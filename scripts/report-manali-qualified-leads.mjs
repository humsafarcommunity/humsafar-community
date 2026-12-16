#!/usr/bin/env node
/**
 * Private aggregate report for confirmed organic Manali leads.
 * Requires SANITY_READ_TOKEN (or SANITY_WRITE_TOKEN) in the execution environment.
 * Only aggregated numbers are logged; names and phone numbers never appear in stdout.
 *
 * Usage: npm run report:manali-leads -- 2026-11-30
 * Defaults to today's date in Asia/Kolkata. A "qualified" record must also be
 * manually tagged "organic" and have qualifiedAt and a valid contact number.
 */
const SITE_TZ = "Asia/Kolkata";
const PROJECT_ID = "fghdctku";
const DATASET = "production";
const API_VERSION = "2024-03-01";
const DAILY_GOAL = 200;

function localDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (!Number.isFinite(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE_TZ, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const pick = (type) => parts.find((p) => p.type === type)?.value;
  return `${pick("year")}-${pick("month")}-${pick("day")}`;
}

function normalizePhone(input) {
  const digits = String(input || "").replace(/\D/g, "");
  // Callback form accepts 10-digit Indian mobile numbers, optionally with +91.
  const phone = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(phone) ? phone : null;
}

function hasManaliIntent(lead) {
  return [lead.trip, lead.destination, lead.page, lead.landingPage]
    .some((v) => /manali/i.test(String(v || "")));
}

const requestedDay = process.argv[2] || localDate(new Date());
if (!/^\d{4}-\d{2}-\d{2}$/.test(requestedDay) || localDate(`${requestedDay}T12:00:00+05:30`) !== requestedDay) {
  console.error("Provide a valid YYYY-MM-DD date (Asia/Kolkata).");
  process.exit(2);
}

const token = process.env.SANITY_READ_TOKEN || process.env.SANITY_WRITE_TOKEN;
if (!token) {
  console.error("Missing SANITY_READ_TOKEN or SANITY_WRITE_TOKEN. Run only in a secure operator environment.");
  process.exit(2);
}

// Only fetch what is needed for qualification and duplicate checking, not names/emails.
const query = `*[_type == "lead" && qualification == "qualified" && acquisitionChannel == "organic"]{
  _id, phone, qualifiedAt, trip, destination, page, landingPage
}`;
const endpoint = `https://${PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${DATASET}?query=${encodeURIComponent(query)}`;
let rows;
try {
  const response = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`Sanity query failed (HTTP ${response.status})`);
  const result = await response.json();
  if (!Array.isArray(result.result)) throw new Error("Unexpected Sanity query response");
  rows = result.result;
} catch (error) {
  console.error(`Report unavailable: ${error.message}`);
  process.exit(1);
}

const eligible = rows.filter(hasManaliIntent);
const invalidPhone = eligible.filter((lead) => !normalizePhone(lead.phone)).length;
const missingQualificationDate = eligible.filter((lead) => !localDate(lead.qualifiedAt)).length;

// Deduplicate by verified phone across all qualified organic Manali records,
// regardless of day. The first valid qualification timestamp wins.
const firstByPhone = new Map();
for (const lead of eligible) {
  const phone = normalizePhone(lead.phone);
  const stamp = Date.parse(lead.qualifiedAt || "");
  if (!phone || !Number.isFinite(stamp)) continue;
  const existing = firstByPhone.get(phone);
  if (existing === undefined || stamp < existing) firstByPhone.set(phone, stamp);
}

const dateCounts = {};
for (const timestamp of firstByPhone.values()) {
  const day = localDate(timestamp);
  dateCounts[day] = (dateCounts[day] || 0) + 1;
}
const count = dateCounts[requestedDay] || 0;
const report = {
  date: requestedDay,
  timezone: SITE_TZ,
  metric: "unique_qualified_organic_manali_leads",
  count,
  dailyGoal: DAILY_GOAL,
  progressPercent: Math.round(count / DAILY_GOAL * 10000) / 100,
  remainingToGoal: Math.max(0, DAILY_GOAL - count),
  quality: {
    qualifiedOrganicManaliRecords: eligible.length,
    uniqueVerifiedPhonesAcrossHistory: firstByPhone.size,
    duplicateRecordsExcluded: eligible.length - new Set(eligible.map((r) => normalizePhone(r.phone)).filter(Boolean)).size - invalidPhone,
    recordsMissingValidPhone: invalidPhone,
    recordsMissingQualificationDate: missingQualificationDate
  },
  interpretation: "Only CRM-verified qualified+organic Manali records are counted. GA4 clicks, tests, unreviewed and missing-date leads are excluded. Historical repeats by phone count only on the first qualification date."
};
console.log(JSON.stringify(report, null, 2));
