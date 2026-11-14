# Explore Alberta Trails

A one-page web development assessment. The site introduces Alberta trails, shows the Lake Minnewanka trailhead on an interactive map, offers current weather estimates, and demonstrates enquiry form validation.

## Run it locally

1. Open the project folder in Visual Studio Code.
2. Start a local web server. If you use the Live Server extension, right-click [index.html](index.html) and choose **Open with Live Server**.
3. Try **Load interactive map**, **Check live weather**, and the enquiry form. Use sample form details. The form does not send messages, and it prints sample JSON only on localhost.

There is no build step or API key. OpenStreetMap and Open-Meteo need an internet connection, and the page contacts them only when you choose to use the map or weather.

## Project overview

| Part | What it covers |
| --- | --- |
| 1. Layout | A responsive single page using semantic HTML, custom CSS, and a trimmed local Bootstrap stylesheet. |
| 2. Interactivity | Required-field checks, accessible error messages, and sample JSON output on localhost. |
| 3. Integration | An opt-in OpenStreetMap embed, Open-Meteo weather estimates, and asset and metadata optimization. |
| 4. Debugging and release | Separate testing of the flawed scaffold, versioned asset URLs, cookie-free form behaviour, and mobile verification. |

[index.html](index.html) is the only page. [styles.css](styles.css) and [bootstrap.used.min.css](bootstrap.used.min.css) style it. [js/script.js](js/script.js) handles the form, [js/map.js](js/map.js) handles the map and weather, and the [SVG preview](images/minnewanka-preview.svg) is shown before the map loads.

## Testing and deployment

- [Decision log](decision_log.md): integration choices, privacy tradeoffs, and Part 3 optimization.
- [Troubleshooting log](troubleshoot_log.md): reproduced errors, fixes, evidence, and mobile tests at 360 × 640 and 414 × 896. The Part 4 local Lighthouse Mobile audit scored 100 for Performance and SEO.
- [Deployment checklist](deployment.md): GitHub Pages setup and live HTTPS verification. Local tests do not replace the checks on the published site.
- [Maintenance plan](maintenance_plan.md): release checks, quarterly reviews, and rollback steps.

## AI usage

AI was used to create website code and visual assets, including the SVG map preview. Humans reviewed the code and visuals and added langthy comments. The live map and weather data come from OpenStreetMap and Open-Meteo, respectively.
