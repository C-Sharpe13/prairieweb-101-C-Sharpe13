# Part 4 troubleshooting log

**Method.** I ran a separate temporary copy of the supplied scaffold in headless Chrome, preserving its markup and script tokens and formatting the pasted text onto lines. I intercepted network requests so no obsolete dependency, media embed, or tracker was contacted. The scaffold never replaced the one-page site. Repairs were checked against the existing Part 3 implementation and tested locally; the test fixtures and tools are outside the repository.

| Issue | Fix &Evidence Link |
| --- | --- |
| **1. No document language.** The browser reported no `lang` value. | Keep English declared on the [document element](index.html#L2). See [markup inspection](#baseline-markup-and-assets). |
| **2. Weak search metadata.** The title was just “Trails”; there was no description. | Keep the descriptive title, search description, and link-preview metadata in the [page head](index.html#L39). |
| **3. Incomplete mobile viewport.** Chromium accepted unquoted `name=viewport`; the missing quotes alone were not a parse error. The scaffold omitted the initial scale. | Use quoted attributes and an explicit [device-width viewport with initial scale](index.html#L37). See [mobile results](#local-regression-results). |
| **4. Stale-cache intent.** The year-long cache value was in HTML; the test response had no corresponding HTTP header. | Do not use the cache meta tag. Give all five local assets [content-versioned URLs](index.html#L57) and request [fresh weather data](js/map.js#L50). See [cache verification](#cache-and-cookie-evidence) and the [hosting limits](deployment.md#cache-and-secrets). |
| **5. Full obsolete framework import.** The scaffold requested Bootstrap 3.3.7 from a CDN. | Keep the [local pruned Bootstrap 5.3.8 subset](bootstrap.used.min.css), with no runtime CDN dependency. The import was deliberately intercepted; its transfer size was not measured. |
| **6. CSS rules conflict or are unused.** The computed body margin was 8 px, and the background rule selected the desktop image at 360 px and the mobile image at 800 px. The scaffold had no element with the background class. | Use one [body margin](styles.css#L25), drop the unused swapped backgrounds, and keep the [responsive grid and tap targets](styles.css#L532). |
| **7. Missing and unoptimized raster assets.** The scaffold requested hero, logo, desktop, and mobile images that were not supplied. | Use a [CSS-gradient hero](styles.css#L129), a text brand, and a [small responsive SVG preview](images/minnewanka-preview.svg). No raster was available to convert or measure. See [asset evidence](#baseline-markup-and-assets). |
| **8–9. Blocking HTTP jQuery and a legacy slider.** HTTPS blocked jQuery; the slider threw `$ is not defined`. Its head script also ran before the slider markup, and its source attempted to write an unflagged last-slide cookie. | Remove both dependencies rather than update code the site doesn't use. The [local ES modules](index.html#L617) run after parsing; [native details](index.html#L564) and the [map toggle](js/map.js#L6) need no slider. See [HTTPS failure](#baseline-https-failure). |
| **10.1 and 10.5. Global and dead code.** `weatherData`, the always-true validator, and the unused helper were visible on `window`. | Keep state in modules and remove the unused functions. Share the [form-error lookup](js/script.js#L54) and isolate the [weather fetch helper](js/map.js#L45) from rendering. |
| **10.2. Broken weather request and destructive DOM write.** HTTP was blocked on HTTPS; a 400 response reached the temperature lookup and threw. A mock success replaced the hero heading with `Temp: 8`; appending 1 to that text was not a dew point calculation. | Use [HTTPS and the fixed Alberta coordinates](js/map.js#L35), the supported current fields, an eight-second timeout, status and shape checks, and a fallback. Write only to the [weather readings](js/map.js#L76). See [both weather reproductions](#baseline-weather-and-form). |
| **10.3. Blank form accepted and insecure cookie set.** Clicking Send with no values created `contact=true` and logged a FormData object. | [Validate every field](js/script.js#L123) and focus the first error. [Keep JSON logging on loopback only](js/script.js#L147) for the assignment. The hosted page validates without sending, storing, or logging submitted details. See [cookie evidence](#cache-and-cookie-evidence). |
| **10.4. Unbounded logging.** “still running” appeared twice in just over two seconds. | Remove the interval. Only [one request timeout](js/map.js#L45) or [field debounce timers](js/script.js#L105) are used, and they are cleared or removed when done. |
| **11. Image-only heading and missing alt.** The broken logo had no alt text. | Use the [visible text brand](index.html#L69) and a text hero heading. The map illustration is decorative and has empty alt text. |
| **12. Broken tags and form structure.** Main stayed inside Header, the form stayed inside UL, and the malformed iframe close swallowed the footer and trailing text. | Use valid [main markup](index.html#L129), a [standalone labelled form](index.html#L383), and a correctly closed iframe and footer. See [parsed DOM evidence](#baseline-markup-and-assets). |
| **13. Eager media and tracking markup.** The scaffold requested a standard YouTube embed at startup without a sandbox; the malformed tracker snippets did not successfully load. | Remove the media and tracker snippets. The [map template](index.html#L296) loads only by choice, with lazy sizing, no-referrer, and a script-only sandbox. The page's [CSP](index.html#L23) limits third-party connections and frames. |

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

- The scaffold's HTML cache meta did not set the response header. The repaired page requested all five assets at their matching content revisions. The revision check hashes file text after normalizing CRLF to LF and compares the first 12 hexadecimal digits to each URL's v value.
- Fresh browser contexts showed **zero first-party cookies** and an empty document.cookie after the form, map, and weather checks. Weather request headers contained no Cookie or Referer, and the map request contained no Referer. The third-party responses in this test were mocks, so inspect real provider cookies separately after deployment.
- The repaired site has no first-party cookie or browser-storage writer. Local form samples are printed only in the loopback preview; the hosted-path test printed none.

## Local regression results

| Chrome touch viewport | What passed |
| --- | --- |
| **360 × 640** | No horizontal overflow; keyboard skip link focused Main; all 22 measured controls were at least 44 × 44 CSS px. Taps opened and closed the map, fetched weather, and expanded an FAQ. Weather success, HTTP 503, invalid data, network failure, timeout, and retry all passed. The form showed four errors on blank submit and validated a sample without navigating or sending data. |
| **414 × 896** | Same layout, keyboard, touch, map, and form checks. Weather success, HTTP 503, invalid data, network failure, and retry passed. All 22 measured controls were at least 44 × 44 CSS px. |
| **414 × 896, loopback** | The same demo form printed escaped, indented JSON for sample details only in the local console. |

Both HTTPS project-path simulations loaded all five versioned assets, made no third-party requests before opt-in, and reported **zero uncaught JavaScript errors or mixed-content warnings**. These are local browser checks, not a GitHub Pages deployment or a physical-device test.

**Part 4 performance baseline:** Lighthouse 13.6.0 Mobile, one localhost initial-load audit before map or weather opt-in: **100 Performance / 100 SEO**, LCP **1.35 s**, CLS **0**. Record separate results for the published URL after deployment.
