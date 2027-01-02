// Before the listing is uploaded: can App Store Connect take the review notes?
//
// Apple saves the App Review notes of a version only together with a review
// contact (first name, last name, phone, email). The contact is personal and
// is typed on the version's page, never kept in this public repository. While
// it is missing, an upload of the notes is refused, and the upload tool ends
// there, before the screenshots. So: when the contact is missing, the notes
// are left out of this upload (build/appstore/metadata/review_information is
// removed), and the log says whether the notes already in App Store Connect
// are the ones in store/answers.md.
//
// It only reads App Store Connect (GET requests) and shows no personal detail.
//
//   ASC_KEY_ID=… ASC_ISSUER_ID=… ASC_KEY_P8="$(cat AuthKey_….p8)" node scripts/appstore-review-notes.mjs

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { APP } from './_tools.mjs';

const API = 'https://api.appstoreconnect.apple.com';
const { ASC_KEY_ID: KID, ASC_ISSUER_ID: ISS, ASC_KEY_P8: P8RAW } = process.env;
if (!KID || !ISS || !P8RAW) { console.error('appstore-review-notes: set ASC_KEY_ID, ASC_ISSUER_ID and ASC_KEY_P8'); process.exit(2); }
const P8 = P8RAW.includes('BEGIN PRIVATE KEY') ? P8RAW : Buffer.from(P8RAW, 'base64').toString('utf8');
const KEY = crypto.createPrivateKey(P8);
const BUNDLE = JSON.parse(fs.readFileSync(path.join(APP, 'capacitor.config.json'), 'utf8')).appId;
const DIR = path.join(APP, 'build', 'appstore', 'metadata', 'review_information');
const NOTES = path.join(DIR, 'notes.txt');

const b64u = (x) => Buffer.from(x).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const h = b64u(JSON.stringify({ alg: 'ES256', kid: KID, typ: 'JWT' }));
  const p = b64u(JSON.stringify({ iss: ISS, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  return `${h}.${p}.${b64u(crypto.sign('sha256', Buffer.from(`${h}.${p}`), { key: KEY, dsaEncoding: 'ieee-p1363' }))}`;
}
async function get(p) {          // the JSON, or null where there is nothing (404)
  const r = await fetch(API + p, { headers: { Authorization: `Bearer ${token()}` } });
  if (r.status === 404) return null;
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`GET ${p.split('?')[0]}: ${(j.errors || []).map((x) => `${x.status} ${x.code}: ${x.detail || x.title}`).join('; ') || r.status}`);
  return j;
}
const say = (s) => console.log(`appstore-review-notes: ${s}`);
const warn = (s) => console.log(`::warning::${s}`);

if (!fs.existsSync(NOTES)) { say('no review notes in this upload'); process.exit(0); }
const local = fs.readFileSync(NOTES, 'utf8').trim();

const app = ((await get(`/v1/apps?filter[bundleId]=${encodeURIComponent(BUNDLE)}`)) || {}).data?.[0];
if (!app) { say(`no app ${BUNDLE} in App Store Connect yet: the notes are uploaded as they are`); process.exit(0); }
// the version that an upload edits: the one not yet on sale
const LIVE = ['READY_FOR_SALE', 'READY_FOR_DISTRIBUTION', 'REPLACED_WITH_NEW_VERSION', 'REMOVED_FROM_SALE', 'DEVELOPER_REMOVED_FROM_SALE'];
const vs = ((await get(`/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=10`)) || {}).data || [];
const v = vs.find((x) => !LIVE.includes(x.attributes.appVersionState || x.attributes.appStoreState));
if (!v) { say('no version being prepared: the notes are uploaded as they are'); process.exit(0); }
const detail = await get(`/v1/appStoreVersions/${v.id}/appStoreReviewDetail`);
const R = detail && detail.data ? detail.data.attributes : null;
if (!R) { say('no review details yet: the notes are uploaded as they are'); process.exit(0); }

const miss = ['contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail'].filter((k) => !R[k] || !String(R[k]).trim());
if (!miss.length) { say('the review contact is set: the notes are uploaded'); process.exit(0); }

fs.rmSync(DIR, { recursive: true, force: true });
const same = (R.notes || '').trim() === local;
warn(`App Review contact missing (${miss.join(', ')}): Apple refuses the review notes without it, so they are left out of this upload. `
  + (same ? 'The notes in App Store Connect are already the ones in store/answers.md.'
    : 'The notes in App Store Connect DIFFER from store/answers.md: fill in the contact on the version page (App Review Information), then run the listing upload again.'));
