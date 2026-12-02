# Part 4 troubleshooting log

**Method.** The initial Part 4 check ran a separate temporary copy of the supplied scaffold in headless Chrome, preserving its markup and script tokens and formatting the pasted text onto lines. Network requests were intercepted so no obsolete dependency, media embed, or tracker was contacted. The scaffold never replaced the one-page site. The later rubric review preserved the original scaffold from the supplied assessment archive in the ignored personal folder for the owner's VS Code demonstration. Test tools and raw browser reports remain outside the repository. These browser checks do not claim the required IDE exercise or live deployment has been completed.

| Issue | Fix &Evidence Link |
| --- | --- |
| **1. No document language.** The browser reported no `lang` value. | Keep English declared on the [document element](../index.html). See [markup inspection](#baseline-markup-and-assets). |
| **2. Weak search metadata.** The title was just “Trails”; there was no description. | Keep the descriptive title, search description, and link-preview metadata in the [page head](../index.html). |
| **3. Incomplete mobile viewport.** Chromium accepted unquoted `name=viewport`; the missing quotes alone were not a parse error. The scaffold omitted the initial scale. | Use quoted attributes and an explicit [device-width viewport with initial scale](../index.html). See [mobile results](#local-regression-results). |
| **4. Stale-cache intent.** The year-long cache value was in HTML; the test response had no corresponding HTTP header. | Do not use the cache meta tag. Give local assets [content-versioned URLs](../index.html) and request [fresh weather data](../js/map.js). See [cache verification](#cache-and-cookie-evidence) and the [hosting limits](deployment.md#cache-and-secrets). |
| **5. Full obsolete framework import.** The scaffold requested Bootstrap 3.3.7 from a CDN. | Keep the [local pruned Bootstrap subset](../bootstrap.used.min.css), with no runtime CDN dependency. The import was deliberately intercepted; its transfer size was not measured. |
| **6. CSS rules conflict or are unused.** The computed body margin was 8 px, and the background rule selected the desktop image at 360 px and the mobile image at 800 px. The scaffold had no element with the background class. | Use one [body margin](../styles.css), drop the unused swapped backgrounds, and keep the [responsive grid and tap targets](../styles.css). |
| **7. Missing and unoptimized raster assets.** The scaffold requested hero, logo, desktop, and mobile images that were not supplied. | Use a [CSS-gradient hero](../styles.css), a text brand, and a [small responsive SVG preview](../images/minnewanka-preview.svg). No raster was available to convert or measure. See [asset evidence](#baseline-markup-and-assets). |
| **8–9. Blocking HTTP jQuery and a legacy slider.** HTTPS blocked jQuery; the slider threw `$ is not defined`. Its head script also ran before the slider markup, and its source attempted to write an unflagged last-slide cookie. | Remove both dependencies rather than update code the site doesn't use. The [local ES modules](../index.html) run after parsing; [native details](../index.html) and the [map toggle](../js/map.js) need no slider. See [HTTPS failure](#baseline-https-failure). |
| **10.1 and 10.5. Global and dead code.** `weatherData`, the always-true validator, and the unused helper were visible on `window`. | Keep state in modules and remove the unused functions. Share the [form-error lookup](../js/script.js) and isolate the [weather fetch helper](../js/map.js) from rendering. |
| **10.2. Broken weather request and destructive DOM write.** HTTP was blocked on HTTPS; a 400 response reached the temperature lookup and threw. A mock success replaced the hero heading with `Temp: 8`; appending 1 to that text was not a dew point calculation. | Use [HTTPS and the fixed Alberta coordinates](../js/map.js), the supported current fields, an eight-second timeout, status and shape checks, and a fallback. Write only to the [weather readings](../js/map.js). See [both weather reproductions](#baseline-weather-and-form). |
| **10.3. Blank form accepted and insecure cookie set.** Clicking Send with no values created `contact=true` and logged a FormData object. | [Validate every field](../js/script.js) and focus the first error. [Keep JSON logging on loopback only](../js/script.js) for the assignment. The hosted page validates without sending, storing, or logging submitted details. See [cookie evidence](#cache-and-cookie-evidence). |
| **10.4. Unbounded logging.** “still running” appeared twice in just over two seconds. | Remove the interval. Only [one request timeout](../js/map.js) or [field debounce timers](../js/script.js) are used, and they are cleared or removed when done. |
| **11. Image-only heading and missing alt.** The broken logo had no alt text. | Use the [visible text brand](../index.html) and a text hero heading. The map illustration is decorative and has empty alt text. |
| **12. Broken tags and form structure.** Main stayed inside Header, the form stayed inside UL, and the malformed iframe close swallowed the footer and trailing text. | Use valid [main markup](../index.html), a [standalone labelled form](../index.html), and a correctly closed iframe and footer. See [parsed DOM evidence](#baseline-markup-and-assets). |
| **13. Eager media and tracking markup.** The scaffold requested a standard YouTube embed at startup without a sandbox; the malformed tracker snippets did not successfully load. | Remove the media and tracker snippets. The [map template](../index.html) loads only by choice, with lazy sizing, no-referrer, and a restricted sandbox. The page's [CSP](../index.html) limits third-party connections and frames. |

## Baseline HTTPS failure

- Chrome reported **Mixed Content** for the HTTP jQuery script and the HTTP weather fetch; both requests were blocked.
- Script errors: **$ is not defined** and **Failed to fetch**.
- The standard YouTube iframe was requested on initial load. The test supplied a placeholder response instead of loading YouTube.

## Baseline weather and form

- **Mock HTTP 400:** the scaffold called its success handler anyway and threw **Cannot read properties of undefined (reading 'temperature')**.
- **Mock HTTP 200:** the hero text became **Temp: 8** and the hero heading disappeared.
- The form had **zero required fields**. Blank submission created a session cookie named **contact**, with **Secure=false** and **HttpOnly=false**. The source set no SameSite flag; Chrome reported its default of Lax.
- Console output included **FormData** and two copies of **still running** during the short capture.

## Baseline markup and assets

- Parsed DOM: no document language, main's parent was HEADER, the form's parent was UL, the iframe contained the malformed closing tag as text, and no footer element was parsed.
- The logo had no alt attribute. Local hero and logo requests returned 404 because those assets were not supplied. For the otherwise-unused background rule, applying the class to a temporary inspection element showed desktop.jpg at 360 px and mobile.jpg at 800 px.

## Cache and cookie evidence

- The scaffold's HTML cache meta did not set the response header. The repaired page requested the five then-current assets at their matching content revisions. The revision check hashes file text after normalizing CRLF to LF and compares the first 12 hexadecimal digits to each URL's v value.
- Fresh browser contexts showed **zero first-party cookies** and an empty document.cookie after the form, map, and weather checks. Weather request headers contained no Cookie or Referer, and the map request contained no Referer. The third-party responses in this test were mocks, so inspect real provider cookies separately after deployment.
- The repaired site has no first-party cookie or browser-storage writer. Local form samples are printed only in the loopback preview; the hosted-path test printed none.

## Local regression results

| Chrome touch viewport | What passed |
| --- | --- |
| **360 × 640** | No horizontal overflow; keyboard skip link focused Main; all 22 measured controls were at least 44 × 44 CSS px. Taps opened and closed the map, fetched weather, and expanded an FAQ. Weather success, HTTP 503, invalid data, network failure, timeout, and retry all passed. The form showed four errors on blank submit and validated a sample without navigating or sending data. |
| **414 × 896** | Same layout, keyboard, touch, map, and form checks. Weather success, HTTP 503, invalid data, network failure, and retry passed. All 22 measured controls were at least 44 × 44 CSS px. |
| **414 × 896, loopback** | The same demo form printed escaped, indented JSON for sample details only in the local console. |

Both HTTPS project-path simulations loaded the five then-current versioned assets, made no third-party requests before opt-in, and reported **zero uncaught JavaScript errors or mixed-content warnings**. These are local browser checks, not a GitHub Pages deployment or a physical-device test.

**Part 4 performance baseline:** Lighthouse 13.6.0 Mobile, one localhost initial-load audit before map or weather opt-in: **100 Performance / 100 SEO**, LCP **1.35 s**, CLS **0**. Record separate results for the published URL after deployment.

## Rubric review — November 14, 2026

This review used the full assessment instructions and all four Competent rubric columns. The earlier results above describe the original Part 4 check; the current release uses the changes below.

| Issue | Fix &Evidence Link |
| --- | --- |
| Form fields lacked the fieldset/legend grouping in rubric 4.1. | Added two visible groups in [index.html](../index.html). Chrome and Edge found both legends, all four visible labels and all four required fields. |
| The blank weather time element failed HTML validation. | [map.js](../js/map.js) now creates a time element only after receiving a real timestamp. Final W3C Nu 26.11.10 direct-input result: **0 errors, 5 warnings**. Warnings concern relative assets under CSP in the uploaded document; runtime tests load them successfully. Revalidate the published URL to resolve the origin context. |
| Canonical metadata was missing; fictional trails and contact details looked real. | Added canonical and og:url for the planned repository Pages URL; labelled fictional examples and the form demo in [index.html](../index.html). Confirm both URLs after publication. |
| Three trail links had accessible names that omitted their visible wording. | Names now start with “Ask about this trail” and add the trail name. The final automated WCAG 2 A/AA, 2.1 A/AA and 2.2 AA checks found **0 violations** at 320, 360, 414 and 1280 pixels. This does not certify complete WCAG conformance or actual screen-reader speech. |
| The map sandbox needed to preserve OSM's own origin for tile requests; provider data collection needed clearer notices. | The [map template](../index.html) permits scripts and the cross-origin viewer's own origin while retaining other restrictions. Real OSM tiles returned HTTP 200 with an OSM export-viewer referrer; the outer iframe request omitted this site's referrer. No first-party or provider cookies were observed in this fresh-profile sample. Provider behaviour can change. |
| Weather attribution named CC BY 4.0 without linking its licence or describing rounding. | The visible [weather credit](../index.html) now links the provider and licence and describes rounding. Visible notices explain residual provider logs and link privacy terms; [decision_log.md](decision_log.md) records the tradeoffs. |
| Rubric 6.1 calls for minification; 6.3 calls for responsive image markup. | Retained commented source files and added compact runtime copies. Added a picture with SVG preference and 320/640-pixel PNG srcset fallbacks. Modern browsers request the SVG; fallback dimensions reserve the same space. Current [README](README.md#editing-the-commented-files) explains regeneration. |
| Bootstrap had a newer patch. | Reviewed the official 5.3.9 release and regenerated [the subset](../bootstrap.used.min.css), retaining the full MIT licence. Full CSS: 232,360 bytes; subset: 12,188 bytes. Custom CSS: 30,657 → 8,250 bytes; form JS: 10,554 → 2,207 bytes; map JS: 8,381 → 2,435 bytes. Figures are uncompressed file sizes from this review. |
| No-JavaScript form submission could not demonstrate the intended client-side workflow. | The submit button starts disabled and [script.js](../js/script.js) enables it only after attaching its handler. Both browsers show a no-JavaScript explanation and retain the map/forecast fallback links. |
| Debugging and cache-reset evidence was incomplete. | Used Chrome's DevTools protocol to pause inside the actual compact submit handler, step over preventDefault, and resume. Blank submit produced four errors and focused Name. Disabled the cache, cleared browser cache/cookies and this test origin's storage, then reloaded and observed both versioned modules being requested. Restored normal cache handling afterward. This used an intercepted local HTTPS test origin, not GitHub Pages. |

### Current browser and performance evidence

Chrome **155.0.8059.85** and Edge **157.0.4341.42** passed at **360 × 640**, **414 × 896**, **768 × 1024** and **1280 × 900**. Checks covered overflow, keyboard skip navigation, 22 key controls at least 44 × 44 CSS pixels, FAQ interaction, blank and whitespace-only values, invalid email, forged dropdown values, 500/501-character messages, markup as text, local encoded JSON, and no hosted JSON logging. Debounce checks passed at 299 ms (unchanged) and 300 ms (updated). No form navigation, data submission, first-party cookies, browser storage writes or uncaught errors occurred.

Mocked weather success, HTTP 503, invalid JSON, incomplete data, network failure and retry passed in both browsers; the eight-second timeout passed in Chrome. A separate real-provider check loaded the map and current weather successfully with no console errors. Images of the map and both mobile form layouts were visually inspected. Reduced-motion testing disabled card transitions and smooth scrolling. Tests used browser emulation, not physical phones.

**Final Lighthouse 13.6.0 Mobile, localhost, before opt-in:** Performance **100**, SEO **100**, Accessibility **100**, Best Practices **100**, LCP **1.20 s**, CLS **0**. The accessible-name audit passed after the link fix. Small render-blocking stylesheets remain as performance suggestions, not failed functional requirements. The required score thresholds are met locally; live Pages measurements are pending.

**Still needs owner evidence:** actual screen-reader announcements; original scaffold run from VS Code; instructor-only repository access and PR review; deployed HTTPS, redirect, headers and live audits; Part 4 recording and submission links. See [deployment.md](deployment.md). The owner reports Part 1 and Part 2 videos complete; the Part 3 video is outside this review.
