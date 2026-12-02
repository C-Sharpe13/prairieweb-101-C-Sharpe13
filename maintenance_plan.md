# Part 4 maintenance plan

**Owner:** Repository maintainer. **Scope:** The single-page site, the weather and map integrations, and the GitHub Pages release. Keep release dates, commit IDs, measurements, and fixes in a short maintenance record. Use sample form values when testing.

## After each release

Once Pages reports a successful deployment, run the [live checklist](deployment.md#record-after-publishing) in a clean browser. Confirm HTTPS and its redirect, load both opt-in tools, check the weather failure message and retry, and test the form with valid and blank values. Retest at **360 × 640** and **414 × 896** for overflow and awkward taps. Check Console and Network for script errors, mixed content, missing assets, and failed provider requests. Record the URL, browser, viewport, commit, and any error text without including visitor details.

Check **Application → Cookies** before and after using the form, map, and weather. The site should create no first-party cookies. Record any third-party cookies separately after opt-in. If a future first-party feature needs a cookie, review its purpose and test **Secure**, the appropriate **SameSite** policy, a narrow scope and expiry, and **HttpOnly** for server-set cookies that JavaScript does not need. An unexpected cookie blocks release sign-off until its source is understood.

## Monitor and review quarterly

Run Lighthouse Mobile on the published URL after each release and at least quarterly, with the map and weather unloaded for a like-for-like initial-load comparison. Record performance, SEO, LCP, and CLS with the release commit. Investigate either score below **90**, a sustained drop from the previous release, or repeat console and provider failures. Use Pages deployment history and manual checks rather than adding visitor tracking by default.

Each quarter, check the Pages HTTPS configuration, OpenStreetMap and Open-Meteo endpoints, attribution, privacy terms, fallback links, and Chrome/Edge behaviour. Review the pinned Bootstrap version and its advisories. If it needs updating, regenerate the pruned subset, keep its license, and retest the layout. After source changes, regenerate compact CSS/JS copies using the README commands. Update every changed asset's revision, then confirm Pages serves matching HTML and assets. Check canonical metadata against the live URL.

## Rollback and next improvements

If a release breaks a main feature, record the failure and find the last known-good deployment commit. Revert the offending release commit on main using git revert (or a reviewed revert PR); avoid rewriting history. The owner pushes the revert, waits for Pages to rebuild, and repeats the release checks. Confirm the old HTML and matching asset revisions are being served before closing the incident.

Future improvements: add repeatable form and weather regression tests, test on a physical phone and with a screen reader, and consider more trailheads without requesting the visitor's location.
