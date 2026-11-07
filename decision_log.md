# Part 3 decision log

## Map and weather

I added the map and weather to the existing page so visitors can go from Trails to Map & Weather to the enquiry form without leaving the page. The location is Lake Minnewanka Day-use Area, the Stewart Canyon trailhead in [Banff National Park](https://parks.canada.ca/pn-np/ab/banff/activ/randonnee-hiking).

[OpenStreetMap's export viewer](https://wiki.openstreetmap.org/wiki/Export_tab) shows the trailhead without an API key. The [Open-Meteo forecast API](https://open-meteo.com/en/docs) supplies current model estimates for temperature, apparent temperature, wind, and precipitation at the same coordinates. Fetch checks the HTTP response and data, times out after eight seconds, and offers a retry and an official Banff forecast link if it fails.

## Privacy

Neither service loads until the visitor chooses it. The map uses the dedicated export URL with only bounds, layer, and marker parameters. OpenStreetMap doesn't offer a separate no-cookie URL; the opt-in iframe adds lazy loading, a no-referrer policy, and a sandbox allowing scripts only. Popups, form submission, and top-level navigation remain restricted. The page also sets its referrer policy to no-referrer. The weather fetch omits credentials and sends fixed trailhead coordinates, never the visitor's location or enquiry data. CSP limits external frames to the map endpoint and external connections to the forecast endpoint.

After opt-in, [OpenStreetMap and its delivery providers](https://osmfoundation.org/wiki/Privacy_Policy) can still receive IP and device information and log map requests. The sandbox doesn't guarantee cookie-free requests. [Open-Meteo](https://open-meteo.com/en/terms) may log IP addresses and requested coordinates. Both sources are credited on the page.

## Performance

PurgeCSS 8.0.0 filtered Bootstrap 5.3.8 against the page's HTML. The local MIT-licensed subset is 11,928 bytes versus 232,111 bytes for the original minified CSS (about 95% smaller, before compression). The hero is a CSS gradient, so there was no raster image to convert. A small responsive SVG previews the map; the preview and iframe share an aspect ratio to avoid layout shift.

Lighthouse 13.6.0, Mobile, serving the main folder as the site root over local HTTP, initial load before opt-in: **100 Performance / 100 SEO** in all three runs. Median LCP was 1.35 seconds and CLS was 0. The live map and weather were verified separately.

## SEO and AIO

Updated the document title, meta name="description", and meta name="robots" (index, follow, max-snippet:-1). Added og:type, og:title, og:description, og:site_name, and og:locale. No AI-only meta tags were added: [Google's AI search guidance](https://developers.google.com/search/docs/appearance/ai-features) calls for normal SEO fundamentals. The trailhead name, route context, and source links are readable in HTML without JavaScript.
