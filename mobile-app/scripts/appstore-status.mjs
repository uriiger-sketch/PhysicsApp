// What is still to do in App Store Connect before the version can be
// submitted, read from App Store Connect itself. It only reads (GET requests):
// nothing is changed, uploaded or submitted.
//
//   ASC_KEY_ID=… ASC_ISSUER_ID=… ASC_KEY_P8="$(cat AuthKey_….p8)" node scripts/appstore-status.mjs
//
// The Store apps workflow runs it (the "what is left" tick box) after its
// uploads. The repository is public and so is a workflow's log: the review
// contact and the copyright are reported as set or missing, never shown.
//
// Some forms are not in Apple's API at all -- the agreements, the bank
// account and the tax forms, App Privacy, the EU trader status -- and are
// listed at the end, to be checked in App Store Connect by eye.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { APP, ROOT } from './_tools.mjs';

const API = 'https://api.appstoreconnect.apple.com';
const { ASC_KEY_ID: KID, ASC_ISSUER_ID: ISS, ASC_KEY_P8: P8RAW } = process.env;
if (!KID || !ISS || !P8RAW) { console.error('appstore-status: set ASC_KEY_ID, ASC_ISSUER_ID and ASC_KEY_P8'); process.exit(2); }
// the .p8 as it is, or base64 of it (as the workflow's other steps take it)
const P8 = P8RAW.includes('BEGIN PRIVATE KEY') ? P8RAW : Buffer.from(P8RAW, 'base64').toString('utf8');
const KEY = crypto.createPrivateKey(P8);

const BUNDLE = JSON.parse(fs.readFileSync(path.join(APP, 'capacitor.config.json'), 'utf8')).appId;
const VERSION = /var APP_VERSION='([0-9.]+)'/.exec(fs.readFileSync(path.join(ROOT, 'physics_game_v28.html'), 'utf8'))[1];

// ── the API: a JSON Web Token of 15 minutes, ES256 ────────────────────────
const b64u = (x) => Buffer.from(x).toString('base64url');
function token() {
  const now = Math.floor(Date.now() / 1000);
  const h = b64u(JSON.stringify({ alg: 'ES256', kid: KID, typ: 'JWT' }));
  const p = b64u(JSON.stringify({ iss: ISS, iat: now, exp: now + 900, aud: 'appstoreconnect-v1' }));
  return `${h}.${p}.${b64u(crypto.sign('sha256', Buffer.from(`${h}.${p}`), { key: KEY, dsaEncoding: 'ieee-p1363' }))}`;
}
async function get(p) {
  const r = await fetch(API + p, { headers: { Authorization: `Bearer ${token()}` } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(`GET ${p.split('?')[0]}: ${(j.errors || []).map((x) => `${x.status} ${x.code}: ${x.detail || x.title}`).join('; ') || r.status}`);
    e.status = r.status;
    throw e;
  }
  return j;
}
async function all(p) {          // every page of a list
  const out = [];
  for (let next = p; next;) { const j = await get(next); out.push(...(j.data || [])); next = j.links && j.links.next ? j.links.next.replace(API, '') : null; }
  return out;
}

// ── the report ────────────────────────────────────────────────────────────
const rows = [];   // [mark, item, detail]: ok, TODO, check (by eye) or ERR
const add = (mark, item, detail = '') => rows.push([mark, item, detail]);
const set = (v) => (v != null && String(v).trim() !== '' ? 'set' : 'missing');
const len = (v) => (v ? `${[...String(v)].length} chars` : 'empty');
async function section(name, fn) {
  try { await fn(); } catch (e) { add('ERR', name, e.message); }
}

const apps = (await get(`/v1/apps?filter[bundleId]=${encodeURIComponent(BUNDLE)}`)).data || [];
if (!apps.length) { console.error(`appstore-status: no app with the bundle ID ${BUNDLE} in App Store Connect`); process.exit(1); }
const app = apps[0], A = app.attributes;
add('ok', 'App record', `${A.name} · ${A.bundleId} · primary language ${A.primaryLocale}`);
add(A.contentRightsDeclaration ? 'ok' : 'TODO', 'Content rights (App Information)',
  A.contentRightsDeclaration || 'not answered: "No, it does not contain, show or access third-party content"');

// app information: the record a new version is edited in
await section('App Information', async () => {
  const infos = (await get(`/v1/apps/${app.id}/appInfos?include=primaryCategory,secondaryCategory`)).data || [];
  const info = infos.find((i) => !/READY_FOR_DISTRIBUTION|REPLACED_WITH_NEW_INFO/.test(i.attributes.state || i.attributes.appStoreState || '')) || infos[0];
  const I = info.attributes, rel = info.relationships || {};
  const cat = (r) => (r && r.data ? r.data.id : null);
  add(cat(rel.primaryCategory) ? 'ok' : 'TODO', 'Category', `${cat(rel.primaryCategory) || 'no primary category'} / ${cat(rel.secondaryCategory) || '-'}`);
  for (const l of await all(`/v1/appInfos/${info.id}/appInfoLocalizations`)) {
    const L = l.attributes;
    add(L.name && L.privacyPolicyUrl ? 'ok' : 'TODO', `Name, subtitle, privacy URL (${L.locale})`,
      `${L.name || 'no name'} · ${L.subtitle || 'no subtitle'} · privacy policy URL ${set(L.privacyPolicyUrl)}`);
  }
  // the age rating: every question unanswered (null) until the form is saved.
  // Three fields stay empty when they do not apply: the Kids category's age
  // band (an app not made for kids), Korea's classification number, and the
  // optional age suitability URL
  const OPTIONAL = new Set(['kidsAgeBand', 'gracRatingClassificationNumber', 'developerAgeRatingInfoUrl']);
  try {
    const d = (await get(`/v1/appInfos/${info.id}/ageRatingDeclaration`)).data;
    const q = Object.entries(d.attributes || {}).filter(([k]) => !OPTIONAL.has(k));
    const open = q.filter(([, v]) => v === null).map(([k]) => k);
    const notNone = q.filter(([, v]) => v !== null && v !== 'NONE' && v !== false).map(([k, v]) => `${k}=${v}`);
    add(open.length ? 'TODO' : 'ok', 'Age rating (App Information → Age Ratings)',
      open.length ? `${open.length} of ${q.length} questions unanswered: ${open.join(', ')}`
        : `answered${notNone.length ? ' -- not None/No: ' + notNone.join(', ') : ', None/No throughout'}; rating ${I.appStoreAgeRating || '(not shown yet)'}`);
  } catch (e) { add(e.status === 404 ? 'TODO' : 'ERR', 'Age rating (App Information → Age Ratings)', e.status === 404 ? 'not set up' : e.message); }
});

// the version
await section('Version', async () => {
  const vs = (await get(`/v1/apps/${app.id}/appStoreVersions?filter[platform]=IOS&limit=10`)).data || [];
  const v = vs.find((x) => x.attributes.versionString === VERSION) || vs[0];
  if (!v) { add('TODO', 'iOS version', `no version ${VERSION}`); return; }
  const V = v.attributes;
  add(V.versionString === VERSION ? 'ok' : 'TODO', 'iOS version', `${V.versionString} · ${V.appVersionState || V.appStoreState} · release ${V.releaseType || '-'}${V.versionString === VERSION ? '' : ` (the game is at ${VERSION})`}`);
  add(V.copyright ? 'ok' : 'TODO', 'Copyright (version page)', set(V.copyright));

  const b = (await get(`/v1/appStoreVersions/${v.id}/build`)).data;
  add(b ? 'ok' : 'TODO', 'Build chosen for the version', b ? `${b.attributes.version} · ${b.attributes.processingState}` : 'none: version page → Build → + → the uploaded build');

  try {
    const R = (await get(`/v1/appStoreVersions/${v.id}/appStoreReviewDetail`)).data.attributes;
    const contact = ['contactFirstName', 'contactLastName', 'contactPhone', 'contactEmail'];
    const miss = contact.filter((k) => !R[k]);
    add(miss.length ? 'TODO' : 'ok', 'App Review contact (version page)', miss.length ? `missing: ${miss.join(', ')}` : 'name, phone and email set');
    add(R.demoAccountRequired ? 'TODO' : 'ok', 'Sign-in required', R.demoAccountRequired ? 'ticked: the app has no account, untick it' : 'no');
    add(R.notes ? 'ok' : 'TODO', 'App Review notes', len(R.notes));
  } catch (e) { add(e.status === 404 ? 'TODO' : 'ERR', 'App Review Information', e.status === 404 ? 'not filled in' : e.message); }

  for (const l of await all(`/v1/appStoreVersions/${v.id}/appStoreVersionLocalizations`)) {
    const L = l.attributes;
    const miss = ['description', 'keywords', 'supportUrl'].filter((k) => !L[k]);
    add(miss.length ? 'TODO' : 'ok', `Texts (${L.locale})`, miss.length ? `missing: ${miss.join(', ')}`
      : `description ${len(L.description)}, keywords ${len(L.keywords)}, promotional text ${len(L.promotionalText)}, support URL set, marketing URL ${set(L.marketingUrl)}`);
    const sets = await all(`/v1/appStoreVersionLocalizations/${l.id}/appScreenshotSets`);
    const shots = [];
    for (const s of sets) {
      const n = (await all(`/v1/appScreenshotSets/${s.id}/appScreenshots`)).length;
      shots.push(`${s.attributes.screenshotDisplayType} ${n}`);
    }
    add(shots.length ? 'ok' : 'TODO', `Screenshots (${L.locale})`, shots.join(', ') || 'none');
  }
});

// the builds Apple has
await section('Builds', async () => {
  const bs = (await get(`/v1/builds?filter[app]=${app.id}&sort=-uploadedDate&limit=5&include=preReleaseVersion`));
  const pre = Object.fromEntries((bs.included || []).map((x) => [x.id, x.attributes.version]));
  if (!(bs.data || []).length) add('TODO', 'Uploaded builds', 'none');
  for (const b of bs.data || []) {
    const B = b.attributes, pv = b.relationships && b.relationships.preReleaseVersion && b.relationships.preReleaseVersion.data;
    const enc = B.usesNonExemptEncryption === false ? 'export compliance answered (no encryption)' : B.usesNonExemptEncryption ? 'uses non-exempt encryption' : 'export compliance NOT answered';
    add(B.processingState === 'VALID' && !B.expired && B.usesNonExemptEncryption === false ? 'ok' : 'TODO',
      `Build ${pv ? pre[pv.id] + ' ' : ''}(${B.version})`, `${B.processingState}${B.expired ? ', EXPIRED' : ''} · ${enc} · uploaded ${String(B.uploadedDate).slice(0, 10)}`);
    // the icon App Store Connect shows for the app is the one Apple took out of a build
    add(B.iconAssetToken && B.iconAssetToken.templateUrl ? 'ok' : 'TODO', `Icon in build (${B.version})`, B.iconAssetToken && B.iconAssetToken.templateUrl ? `Apple read it: ${B.iconAssetToken.width}x${B.iconAssetToken.height}` : 'Apple found no icon in this build');
  }
});

// the price
await section('Price', async () => {
  let s;
  try { s = (await get(`/v1/apps/${app.id}/appPriceSchedule?include=baseTerritory`)); } catch (e) {
    if (e.status === 404) { add('TODO', 'Price (Pricing and Availability)', 'not set: Add Pricing → United States → 14.99 or 15.00'); return; }
    throw e;
  }
  const base = s.data.relationships && s.data.relationships.baseTerritory && s.data.relationships.baseTerritory.data;
  const prices = await get(`/v1/appPriceSchedules/${s.data.id}/manualPrices?include=appPricePoint,territory&limit=50`);
  const points = Object.fromEntries((prices.included || []).filter((x) => x.type === 'appPricePoints').map((x) => [x.id, x.attributes]));
  const list = (prices.data || []).map((p) => {
    const t = p.relationships.territory && p.relationships.territory.data, pp = p.relationships.appPricePoint && p.relationships.appPricePoint.data;
    const P = (pp && points[pp.id]) || {};
    return `${t ? t.id : '?'} ${P.customerPrice ?? '?'} (proceeds ${P.proceeds ?? '?'})${p.attributes.startDate ? ' from ' + p.attributes.startDate : ''}`;
  });
  const free = (prices.included || []).some((x) => x.type === 'appPricePoints' && Number(x.attributes.customerPrice) === 0);
  add(list.length && !free ? 'ok' : 'TODO', 'Price (Pricing and Availability)',
    `base territory ${base ? base.id : '-'}; ${list.length ? list.join('; ') : 'no price'}${free ? ' -- FREE, the price chosen is 15 USD' : ''}`);
});

// the countries
await section('Availability', async () => {
  let av;
  try { av = (await get(`/v1/apps/${app.id}/appAvailabilityV2`)).data; } catch (e) {
    if (e.status === 404) { add('TODO', 'Availability (Pricing and Availability)', 'not set up: Set Up Availability → All Countries or Regions'); return; }
    throw e;
  }
  const ts = await all(`/v2/appAvailabilities/${av.id}/territoryAvailabilities?limit=200`);
  const on = ts.filter((t) => t.attributes.available).length;
  add(on ? 'ok' : 'TODO', 'Availability (Pricing and Availability)', `${on} of ${ts.length} countries or regions${av.attributes && av.attributes.availableInNewTerritories ? ', and new ones as they come' : ''}`);
});

// submissions so far
await section('Review submissions', async () => {
  const subs = (await get(`/v1/reviewSubmissions?filter[app]=${app.id}&filter[platform]=IOS&limit=10`)).data || [];
  add(subs.length ? 'ok' : 'TODO', 'Submitted for review', subs.length ? subs.map((s) => `${s.attributes.state}${s.attributes.submittedDate ? ' ' + String(s.attributes.submittedDate).slice(0, 10) : ''}`).join('; ') : 'not yet: Add for Review → Submit for Review, once everything above is ok');
});

for (const [item, where] of [
  ['Paid Apps Agreement, bank account, tax forms', 'Business → Agreements (the agreement must be Active before a paid app is submitted)'],
  ['App Privacy', 'App Privacy → Get Started → "No, we do not collect data" → Save → Publish'],
  ['EU trader status (Digital Services Act)', 'Business → Agreements → Compliance, or App Compliance on the app'],
]) add('check', item, `not in Apple's API: ${where}`);

// ── print ─────────────────────────────────────────────────────────────────
const w = Math.max(...rows.map((r) => r[1].length));
console.log(`App Store Connect, ${BUNDLE}, version ${VERSION}\n`);
for (const [m, i, d] of rows) console.log(`${m.padEnd(5)} ${i.padEnd(w)}  ${d}`);
const todo = rows.filter((r) => r[0] === 'TODO' || r[0] === 'ERR');
console.log(`\n${todo.length ? `${todo.length} to do` : 'nothing left that the API can see'}; ${rows.filter((r) => r[0] === 'check').length} to check by eye`);
if (process.env.GITHUB_STEP_SUMMARY) {
  const md = [`### App Store Connect: ${BUNDLE} ${VERSION}`, '', '| | Item | State |', '|---|---|---|',
    ...rows.map(([m, i, d]) => `| ${m} | ${i} | ${d.replace(/\|/g, '\\|')} |`)].join('\n');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + '\n');
}
process.exit(rows.some((r) => r[0] === 'ERR') ? 1 : 0);
