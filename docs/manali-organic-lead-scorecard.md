# Manali organic lead growth — measurement scorecard

**Baseline snapshot:** 30 November 2026  
**Source:** connected Humsafar Community GA4 property `properties/505650026`, Organic Search channel (GA4 property time zone: Asia/Calcutta).  
**Baseline interval:** 2–29 November 2026 (28 days). Previous comparison: 5 October–1 November 2026.

## Site-wide organic baseline (all destinations)

| Metric | 2–29 Nov | Previous 28 days | Difference |
| --- | ---: | ---: | ---: |
| Organic sessions | 273 | 148 | +84.5% |
| Organic active users | 154 | 58 | +165.5% |
| Engaged organic sessions | 177 | 105 | +68.6% |
| Engagement rate | 64.8% | 70.9% | -6.1 percentage points |
| Reported organic key events | 0 | 0 | 0 |

The `generate_lead` key event was configured only on 30 November, **after the baseline period**. A test `generate_lead` event appeared in GA4 Realtime on 30 November, but should **not** be reported as a qualified lead or counted toward recurring production conversions.

## Top organic landing pages — 2–29 Nov 2026

| Landing page | Organic sessions |
| --- | ---: |
| `/` (homepage) | 90 |
| `/blog/atal-tunnel-and-sissu-day-trip-from-manali-complete-guide` | 28 |
| `/blog/nepal-trip-without-passport-for-indians-what-documents-do-you-actually-need` | 20 |
| `/blog/manali-to-sissu-day-trip-guide` | 7 |
| `/packages/best-manali-tour-packages-from-delhi-6-days-5-nights` | 5 |
| `/manali-tour-packages` | 4 |
| `/manali-tour-packages/bangalore` | 1 |

Caution: These are *entry sessions*, not all page views or assisted conversions. Organic GA4 includes administrator paths and some `(not set)` entries, so the site-wide total isn't entirely clean consumer traffic. Cross-destination pages also appear; this is not a Manali-only funnel.

## Funnel definitions

1. **Organic sessions:** GA4 session default channel group = Organic Search.
2. **Manali entry sessions:** Organic landing page is a Manali-specific hub, package or blog. Keep **commercial landing sessions** separate from **informational landing sessions**.
3. **Callback enquiries:** `generate_lead` key events from actual stored/accepted form submissions. Exclude QA/test events from business reporting where identifiable.
4. **WhatsApp intent:** `whatsapp_click` and navigation CTA click events; report separately. A click does **not** prove a sent message or a lead.
5. **Qualified Manali leads:** Human/CRM-verified enquiries with a usable contact, confirmed interest in a Manali package, appropriate departure window, and no duplicate/test/bot classification. Do not infer qualified leads from GA4 `generate_lead`.
6. **Sales/bookings:** Separately verified, paid bookings (and revenue), not page clicks.

## Weekly operating report (complete each Monday, previous full week)

| KPI | Value | Notes |
| --- | --- | --- |
| Organic sessions — all destinations | TBD | GA4 |
| Organic sessions landing on Manali commercial pages | TBD | GA4 landing page |
| Organic sessions landing on Manali guides | TBD | GA4 landing page |
| `generate_lead` events — organic | TBD | GA4; exclude tests if possible |
| Confirmed delivered callback records | TBD | CRM/webhook storage |
| Confirmed Manali WhatsApp enquiries | TBD | Operator log, deduplicated |
| **Qualified organic Manali leads** | TBD | Verified manually in CRM; not GA4 alone |
| Qualified organic Manali leads / day | TBD | Total qualified leads / 7 |
| Organic enquiry conversion rate | TBD | Confirmed organic enquiries / relevant organic sessions |
| Bookings sourced to organic Manali leads | TBD | CRM/sales reconciliation |

**Target:** 200 qualified organic Manali leads per day (= 1,400 per week). This target is not yet supported by current traffic scale. At an *illustrative* 5% visitor-to-qualified-lead rate, 200/day would require about 4,000 relevant organic sessions/day. Actual conversion rates must be measured, not assumed.

## Measurement integrity / next actions

- Validate production merge/deployment of PR #67, then submit a consented test lead and confirm the destination preserves `landingPage`, `referrerHost`, and available `utm*` fields. The API marks a lead stored if Sanity or webhook returns success; this does not independently guarantee downstream CRM classification.
- Check GTM and direct GA4 tags for duplicate pageviews; verify with Tag Assistant/DebugView before changing tags.
- Add a simple CRM lead qualification field and record acquisition source, destination, departure window, duplicate status, and sales outcome. Avoid storing personally identifiable data in GA4 event parameters.
- Report `generate_lead` as a **submitted enquiry**, never as a verified qualified lead. `qualify_lead` should only fire after genuine qualification.
- Check search-console indexing, impressions, click-through and organic landing sessions after full weeks; Google results do not change immediately after merges.
