# Explore Alberta Trails

A one-page web development assessment. The site introduces Alberta trails, shows the Lake Minnewanka trailhead on an interactive map, offers current weather estimates, and demonstrates enquiry form validation.

## Run it locally

1. Open the project folder in Visual Studio Code.
2. Start a local web server. If you use the Live Server extension, right-click [index.html](../index.html) and choose **Open with Live Server**.
3. Try **Load interactive map**, **Check live weather**, and the enquiry form. Use sample form details. The form does not send messages, and it prints sample JSON only on localhost.

The checked-in files run without a build step or API key. OpenStreetMap and Open-Meteo need an internet connection, and the page contacts them only when you choose to use the map or weather. The trail cards and visitor centre are fictional examples, not verified trip-planning information.

## Project overview

| Part | What it covers |
| --- | --- |
| 1. Layout | A responsive single page using semantic HTML, custom CSS, and a trimmed local Bootstrap stylesheet. |
| 2. Interactivity | Required-field checks, accessible error messages, and sample JSON output on localhost. |
| 3. Integration | An opt-in OpenStreetMap embed, Open-Meteo weather estimates, and asset and metadata optimization. |
| 4. Debugging and release | Separate testing of the flawed scaffold, versioned asset URLs, cookie-free form behaviour, and mobile verification. |

[index.html](../index.html) is the only page. The commented sources are [styles.css](../styles.css), [js/script.js](../js/script.js) for the form, and [js/map.js](../js/map.js) for the map and weather. The browser loads their smaller `.min.css` / `.min.js` copies and [bootstrap.used.min.css](../bootstrap.used.min.css). The SVG map illustration has two PNG size fallbacks. These are website assets, not test scripts.

The personal `NOT RELATED TO WEBPAGE` folder is ignored by Git. It holds assessment materials and local review notes; it is not part of the site. Browser-test scripts, downloaded tools and generated test reports are kept outside the repository.

## Editing the commented files

After editing a source file, regenerate its compact copy before testing or pushing. With Node.js and npm available, run these commands from the project folder:

```powershell
# Make the small CSS copy from the readable stylesheet.
npx --yes --package=clean-css-cli@5.6.3 cleancss -o styles.min.css styles.css
# Make the small form module from its commented source.
npx --yes --package=terser@5.44.1 terser js/script.js --module --compress --mangle --output js/script.min.js
# Make the small map/weather module from its commented source.
npx --yes --package=terser@5.44.1 terser js/map.js --module --compress --mangle --output js/map.min.js
```

Then change each affected asset's `?v=` revision in index.html, as explained in [deployment.md](deployment.md#cache-and-secrets). Edit the readable originals, not both copies separately. If adding Bootstrap classes, regenerate its subset too; the deployment guide explains how. The two PNGs are fallback exports of the SVG and should be regenerated if the illustration changes.

## Sources and privacy

- Bootstrap 5.3.9: its full MIT licence is retained in the trimmed CSS.
- Map data: [OpenStreetMap contributors](https://www.openstreetmap.org/copyright); the page includes attribution and a privacy link.
- Weather: [Open-Meteo](https://open-meteo.com/en/terms), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The educational use fits the free non-commercial service; a real business must review its terms before reuse. Displayed readings are rounded.
- The form sends and stores nothing. It logs encoded sample JSON only on loopback. No analytics or first-party cookies are created. After opt-in, providers receive network information such as IP addresses. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection) also logs visitor IP addresses for security.

## Review and version control

Use a feature branch, group related changes into clear commits, and open a pull request for the instructor to review before squash-merging into main. The assignment allows the instructor as the only collaborator; do not add other reviewers as collaborators. The owner reviews, pushes and deploys. Local checks cannot verify repository privacy, reviewer permissions or a published deployment.

## Testing and deployment

- [Decision log](decision_log.md): integration choices, privacy tradeoffs, and Part 3 optimization.
- [Troubleshooting log](troubleshoot_log.md): reproduced errors, fixes, evidence, and mobile tests at 360 × 640 and 414 × 896. The Part 4 local Lighthouse Mobile audit scored 100 for Performance and SEO.
- [Deployment checklist](deployment.md): GitHub Pages setup and live HTTPS verification. Local tests do not replace the checks on the published site.
- [Maintenance plan](maintenance_plan.md): release checks, quarterly reviews, and rollback steps.

## AI usage

AI was used to create website code and visual assets, including the SVG map preview. Humans reviewed the code and visuals and added lengthy comments. The live map and weather data come from OpenStreetMap and Open-Meteo, respectively.
