# Part 4 deployment checklist

**Status: local only.** No GitHub settings, branch contents, or deployments were changed remotely. The repository owner will review, push, and publish, then record the live checks below.

## Publish from the private repository

1. Review the local diff and [troubleshooting results](troubleshoot_log.md). Confirm the private repository is eligible for GitHub Pages under your plan or school organization. If Pages is unavailable, ask your instructor about the supported plan or organization; don't change the repository visibility just to work around it.
2. Commit the reviewed changes and push to the repository yourself. The site entry point is [index.html](index.html) at the repository root. Keep the CSS, js, and images in their current locations. The broken fixture and temporary tools are not part of the site.
3. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. This site has no build step. Wait for the Pages deployment to succeed and copy the URL shown under **Visit site**.
4. In **Settings → Pages**, enable **Enforce HTTPS** if it is not already on. Open the live HTTPS URL in a clean browser window. Also try the same URL over HTTP and confirm it redirects to HTTPS. If a custom domain is added later, wait for its certificate to provision before enforcing HTTPS. No redirect script is needed.

See GitHub's [publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [HTTPS guide](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). A private source repository does not necessarily make its published site private. Check access before sharing and keep personal data and secrets out of the publishing source.

## Cache and secrets

- The page uses relative asset links with content revisions, so it can be served from a GitHub Pages repository subpath. When changing a CSS file, module, or preview image, update that URL's v parameter in index.html in the same commit. Current revisions are the first 12 hexadecimal digits of the file's SHA-256 after normalizing line endings to LF. A new release value also works if it changes whenever the asset changes. [Cache-busting reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).
- There is no cache-control meta tag or service worker. Inspect the document's actual Cache-Control and validators in **DevTools → Network → Headers**. Pages determines the response headers; an asset version cannot make an already-cached HTML response refresh sooner. After a release, wait for Pages to serve the new HTML, then confirm the new asset URLs appear. Weather requests use no-store so each click can request a fresh estimate.
- No API keys are needed. If a future workflow or backend needs a secret, keep it in [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) or the backend's environment secrets. Never commit a key or inject it into a browser asset: downloaded JavaScript is readable even if a secret was used at build time.

## Record after publishing

- [ ] Record the deployed HTTPS URL, release commit, and deployment date.
- [ ] Check a successful Pages deployment, a valid HTTPS connection, and the HTTP-to-HTTPS redirect.
- [ ] Open DevTools Console and Network, reload, and opt in to both map and weather. Confirm the page has no mixed-content warnings or missing local assets. Confirm the weather fallback by temporarily blocking its request in DevTools, then unblock and retry.
- [ ] At **360 × 640** and **414 × 896**, tap the navigation, map, weather, form, and FAQ controls. Check valid and blank form submissions with sample data. The published page should not print the sample to Console.
- [ ] Check **Application → Cookies** in a clean profile. Expect no first-party cookie from the site. Check any provider cookies after opt-in separately and record their source.
- [ ] Inspect document and asset response headers and versioned URLs. Record a Lighthouse Mobile performance and SEO baseline for the **published URL**. Local results are recorded separately in the [troubleshooting log](troubleshoot_log.md).

**Published URL / commit / date / results:** pending owner deployment.
