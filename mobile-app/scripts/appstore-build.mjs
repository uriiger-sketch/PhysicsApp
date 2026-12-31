// After the listing upload: give the version its build.
//
// A version in App Store Connect has no build until one is chosen for it
// (version page → Build → +), and until then App Store Connect shows the app
// with an empty icon: the icon it shows is the one inside the chosen build.
// This chooses the newest processed build of the game's version, when there
// is one and the version has none or another. Nothing is submitted for
// review; the choice can be changed on the version's page.
//
//   ASC_KEY_ID=… ASC_ISSUER_ID=… ASC_KEY_P8="$(cat AuthKey_….p8)" node scripts/appstore-build.mjs

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { APP, ROOT } from './_tools.mjs';

const API = 'https://api.appstoreconnect.apple.com';
const { ASC_KEY_ID: KID, ASC_ISSUER_ID: ISS, ASC_KEY_P8: P8RAW } = process.env;
if (!KID || !ISS || !P8RAW) { console.error('appstore-build: set ASC_KEY_ID, ASC_ISSUER_ID and ASC_KEY_P8'); process.exit(2); }
const P8 = P8RAW.includes('BEGIN PRIVATE KEY') ? P8RAW : Buffer.from(P8RAW, 'base64').toString('utf8');
const KEY = crypto.createPrivateKey(P8);
const BUNDLE = JSON.parse(fs.readFileSync(path.join(APP, 'capacitor.config.json'), 'utf8')).appId;
const VERSION = /var APP_VERSION='([0-9.]+)'/.exec(fs.readFileSync(path.join(ROOT, 'physics_game_v28.html'), 'utf8'))[1];

const b64u = (x) => Buffer.from(x).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const h = b64u(JSON.stringify({ alg: 'ES256', kid: KID, typ: 'JWT' }));
  const p = b64u(JSON.stringify({ iss: ISS, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  return `${h}.${p}.${b64u(crypto.sign('sha256', Buffer.from(`${h}.${p}`), { key: KEY, dsaEncoding: 'ieee-p1363' }))}`;
}
async function call(method, p, body) {
  const r = await fetch(API + p, { method, headers: { Authorization: `Bearer ${token()}`, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 204) return null;
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${p.split('?')[0]}: ${(j.errors || []).map((x) => `${x.status} ${x.code}: ${x.detail || x.title}`).join('; ') || r.status}`);
  return j;
}
const say = (s) => console.log(`appstore-build: ${s}`);
const warn = (s) => console.log(`::warning::${s}`);

const app = ((await call('GET', `/v1/apps?filter[bundleId]=${encodeURIComponent(BUNDLE)}`)).data || [])[0];
if (!app) { warn(`no app ${BUNDLE} in App Store Connect`); process.exit(0); }
const vs = (await call('GET', `/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=10`)).data || [];
const v = vs.find((x) => x.attributes.versionString === VERSION);
if (!v) { warn(`no version ${VERSION} in App Store Connect: no build chosen`); process.exit(0); }
const state = v.attributes.appVersionState || v.attributes.appStoreState;
if (!['PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED', 'INVALID_BINARY'].includes(state)) { say(`version ${VERSION} is ${state}: its build is left as it is`); process.exit(0); }

const bs = await call('GET', `/v1/builds?filter[app]=${app.id}&filter[preReleaseVersion.version]=${VERSION}&filter[processingState]=VALID&filter[expired]=false&sort=-uploadedDate&limit=1`);
const b = (bs.data || [])[0];
if (!b) { warn(`no processed build of ${VERSION} yet (Apple takes minutes to an hour after the upload): run the listing upload again later, or choose the build on the version's page`); process.exit(0); }
const now = (await call('GET', `/v1/appStoreVersions/${v.id}/build`)).data;
if (now && now.id === b.id) { say(`version ${VERSION} already has build ${b.attributes.version}`); process.exit(0); }
await call('PATCH', `/v1/appStoreVersions/${v.id}/relationships/build`, { data: { type: 'builds', id: b.id } });
say(`version ${VERSION} now has build ${b.attributes.version}${b.attributes.iconAssetToken ? ', with its icon' : ''}`);
