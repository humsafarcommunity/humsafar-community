# Private daily Manali qualified-lead report

The CLI report counts **unique people marked both qualified and organic** in Sanity Studio, with a Manali-related trip/destination/landing or enquiry page. No visitor is automatically classified organic or qualified.

## Run from a secure machine

1. Open `https://www.humsafarcommunity.com/admin` and verify lead qualifications/acquisition channel have been reviewed by your team.
2. Set `SANITY_READ_TOKEN` in your secure shell or CI secret manager. A read-only token with access to the Sanity production dataset is preferred. Do **not** commit a token or paste it into chats. A write token may also be read by the script if configured.
3. Run `npm run report:manali-leads -- 2026-11-30` (replace date). No date argument uses the current India calendar date.
4. Read the aggregate JSON `count`, `progressPercent`, and `remainingToGoal`. No names or contact numbers are printed.

**Definition:** count one valid Indian contact phone number at the *earliest verified* `qualifiedAt` date across all currently qualified+organic Manali lead records. This intentionally suppresses repeated enquiries by the same phone across days; if the business needs to count separate legitimate journeys over time, establish an explicit CRM journey identifier first. Count is retrospective and may change if qualification/source fields are corrected.

**Data-quality checks:** `recordsMissingValidPhone` and `recordsMissingQualificationDate` are excluded from the count; the team must complete those records for accurate reporting. There is no automated write back to records or data migration. `duplicateRecordsExcluded` is a conservative duplicate estimate.

**Security:** Run only in private infrastructure with a scoped Sanity token, restricted log access, and encrypted secret storage. Do not deploy the report through a public Next.js API endpoint, nor send lead phone numbers to GA4. Do not infer origin solely from `landingPage`; acquisition channel is a human-reviewed CRM field.

**Scheduling:** After the initial secure run succeeds, a private operator/CI scheduler can invoke the same command daily for the *previous completed India date*. Scheduling is not configured by this PR, and no results will be sent automatically.

**Goal:** 200 unique verified organic Manali leads/day, not 200 `generate_lead` events/day. The current recorded count is **unknown** until the script is run with valid credentials and records are reviewed.
