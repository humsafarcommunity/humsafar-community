# Four-destination growth measurement

The traffic goal is 10,000 daily active users across Manali and Sissu, Spiti Valley, Ladakh and Zanskar Valley. Track progress at 50, 100, 500 and 1,000 using the same measure.

In the Humsafar Community GA4 property, create a free-form exploration with **Date** as its only row and **Active users** as its metric. Filter **Page path and screen class** to match this regular expression, and filter **Event name** to equal `page_view`:

```regex
(?i)^/(?:ladakh-tour-packages/?|(?:manali|spiti)-tour-packages(?:/[^/]+)?/?|(?:blog|packages)/[^/]*(?:zanskar|ladakh|pangong|nubra|nyoma|spiti|manali|sissu|solang|atal-tunnel)[^/]*/?)$
```

Use the latest seven complete property dates. Count each active user once on each date through the combined filter. Average the seven daily values. Keep the date-only exploration for the combined total, since a user may visit more than one destination or arrive through more than one channel on the same day.

For distribution tests, append standard GA4 parameters to the relevant destination page. For example, use `utm_source=instagram&utm_medium=organic_social&utm_campaign=ladakh_first_trip`. Use **Session source / medium** and **Session campaign** to compare traffic separately. Keep names, phone numbers, email addresses and other personal information out of link tags.

## Enquiry and booking measurement

- `whatsapp_click` measures clicks on real WhatsApp links. It does not verify that the traveller sent the message.
- `generate_lead` only fires after the callback or popup form receives an HTTP success with `ok: true` and `stored: true` from `/api/lead`. GA4 already marks this event as a key event. Form failures emit `lead_save_failed` and retain the WhatsApp option.
- The events above carry `destination_group` on relevant pages. In GA4 Admin under **Custom definitions**, register an event-scoped dimension for `destination_group` if a per-destination outcome breakdown is needed. The traffic exploration works with standard dimensions.
- Count bookings only after the booking system records a confirmation. The public site currently routes travellers to enquiry or WhatsApp, so it does not emit booking conversions from those actions.

November 2–29, 2026 sitewide baseline from GA4 showed 542 sessions, 273 organic search sessions and zero reported key events in that period. Those totals use different definitions and coverage from the daily destination audience above.
