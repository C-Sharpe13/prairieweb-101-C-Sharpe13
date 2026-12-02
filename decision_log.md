# Part 3 decision log

## Map and weather

The single page includes Lake Minnewanka Day-use Area, the Stewart Canyon trailhead in [Banff National Park](https://parks.canada.ca/pn-np/ab/banff/activ/randonnee-hiking). Other trail cards are labelled fictional examples.

[OpenStreetMap's export viewer](https://wiki.openstreetmap.org/wiki/Export_tab) needs no API key. [Open-Meteo](https://open-meteo.com/en/docs) supplies four current weather estimates at fixed trailhead coordinates. Fetch checks status, numbers and timestamp format, cancels after eight seconds, and provides a retry and official forecast link. Disabling the button during a request prevents simultaneous duplicates. This educational demo uses the free non-commercial API; commercial reuse needs a separate terms review.

## Privacy and licensing

Neither provider loads until selected. OSM has no separate no-cookie URL. Its dedicated export URL uses only map parameters. The responsive iframe uses lazy loading, no-referrer and sandbox="allow-scripts allow-same-origin". The cross-origin viewer keeps its own origin so tile requests carry the OSM referrer required by the [tile policy](https://operations.osmfoundation.org/policies/tiles/); it cannot access this site's DOM. Forms, popups and top-level navigation remain blocked. This allows more provider storage capability than an opaque sandbox and is disclosed.

The page's no-referrer policy hides its URL. Weather requests omit credentials and send neither visitor location nor form details. CSP restricts external frames and connections to the chosen endpoints. Visible notices link both providers' privacy policies: IP/browser information and requests may still be logged, and the map may use cookies. GitHub Pages also logs visitor IP addresses for security. There are no first-party cookies or analytics.

OSM contributors are credited through its copyright link. Open-Meteo has a linked CC BY 4.0 credit and a rounding notice. Bootstrap's MIT notice is preserved.

## Performance

Bootstrap 5.3.9's subset is 12,188 bytes versus 232,360 bytes for full CSS, about 95% smaller. PurgeCSS 8.0.0 removes unused selectors; CleanCSS and Terser generate compact runtime files while commented sources remain readable. Modules defer execution. System fonts require no downloads.

The hero is a gradient, so no photograph needs conversion. A lazy picture uses a scalable SVG with compressed 320/640-pixel PNG srcset fallbacks. Fixed dimensions prevent layout shift. Versioned asset URLs refresh changed files.

Lighthouse 13.6.0 Mobile scored 100 Performance / 100 SEO on localhost before opt-in in the original Part 3 audits and the rubric review. The original median LCP was 1.35 seconds, CLS 0. Current results are in [troubleshoot_log.md](troubleshoot_log.md); published results remain pending.

## SEO and AIO

Updated title, description and robots (index, follow, max-snippet:-1); added og:type, og:title, og:description, og:site_name, og:locale and og:url. A canonical link identifies the planned Pages URL and must match deployment. Language, charset, viewport, author and theme-color remain. [Google's AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) requires normal SEO, not special AI-only metatags. Headings and source information remain readable without JavaScript.
