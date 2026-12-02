# Part 4 deployment checklist

**Status: local only.** No GitHub settings, branch contents, or deployments were changed remotely. The repository owner will review, push, and publish, then record the live checks below.

## Publish from the private repository

1. Review the local diff and [troubleshooting results](troubleshoot_log.md). Confirm the repository is private, named prairieweb-101-C-Sharpe13, and has the instructor as its only collaborator. Confirm private-repository Pages eligibility under your plan or school organization. [GitHub Free does not provide Pages for private repositories](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). If unavailable, ask your instructor about the supported plan or organization; don't make the source public as a workaround.
2. Commit related changes on a feature branch with a clear message, push that branch yourself, and open a pull request for instructor review. Resolve any conflicts and squash-merge the reviewed branch into main. Keep the PR URL as Part 3 evidence. The site entry point is [index.html](../index.html) at the repository root. Keep the CSS, js, and images in their current locations, including the compact runtime copies. The ignored personal folder, broken fixture and temporary tools are not part of the site.
3. In **Settings → Pages → Build and deployment**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. This site has no build step. Wait for the Pages deployment to succeed and copy the URL shown under **Visit site**.
4. In **Settings → Pages**, enable **Enforce HTTPS** if it is not already on. Open the live HTTPS URL in a clean browser window. Also try the same URL over HTTP and confirm it redirects to HTTPS. If a custom domain is added later, wait for its certificate to provision before enforcing HTTPS. No redirect script is needed.

See GitHub's [publishing source instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [HTTPS guide](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https). A private source repository does not necessarily make its published site private. Check access before sharing and keep personal data and secrets out of the publishing source.

## Cache and secrets

- The page uses relative asset links with content revisions, so it can be served from a GitHub Pages repository subpath. After editing a commented CSS/JS source, regenerate its compact copy using the [README commands](README.md#editing-the-commented-files). Update every reference to that asset in index.html, including picture srcset and the icon if an image changes. Current revisions use the first 12 SHA-256 hexadecimal digits: normalize text files to LF, but hash PNG bytes unchanged. A new release value also works if it changes whenever the asset changes. [Cache-busting reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching).
- There is no cache-control meta tag or service worker. Inspect the document's actual Cache-Control and validators in **DevTools → Network → Headers**. Pages determines the response headers; an asset version cannot make an already-cached HTML response refresh sooner. After a release, wait for Pages to serve the new HTML, then confirm the new asset URLs appear. Weather requests use no-store so each click can request a fresh estimate.
- No API keys are needed. If a future workflow or backend needs a secret, keep it in [GitHub Actions secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets) or the backend's environment secrets. Never commit a key or inject it into a browser asset: downloaded JavaScript is readable even if a secret was used at build time.

For a Bootstrap update or new Bootstrap class, download the pinned release's full CSS and LICENSE to a temporary folder. Run PurgeCSS 8.0.0 against index.html with HTML comments removed, enabling unused variables, keyframes and font-face removal. Minify that result with CleanCSS 5.3.3, retain the release's complete MIT notice at the top of bootstrap.used.min.css, and update its revision. The current release is 5.3.9; the checked-in subset is 12,188 bytes. Test both browsers after regenerating it.

## Clear-cache and debugger evidence

In DevTools Network, enable Disable cache while DevTools is open, then reload and confirm the current versioned CSS and modules are requested. In Application, clear this site's storage and cookies in the test profile, then reload and repeat the form and provider checks. Avoid clearing unrelated browser data. Record the result and turn Disable cache off afterward; do not use it to bypass OSM tile caching in normal operation.

In Sources, pretty-print the form module, set a breakpoint on the submit handler, submit a blank form, and step through preventDefault and validation. Record the first invalid field and live-region message. Repeat the original flawed scaffold exercise in VS Code separately; headless browser checks do not establish that the IDE demonstration was completed. Keep the supplied broken file outside the publishing source.

## Record after publishing

- [ ] Record the deployed HTTPS URL, release commit, and deployment date.
- [ ] Confirm canonical and og:url exactly match the published URL. They currently target https://c-sharpe13.github.io/prairieweb-101-C-Sharpe13/; update both if Pages uses a different address.
- [ ] Check a successful Pages deployment, a valid HTTPS connection, and the HTTP-to-HTTPS redirect.
- [ ] Open DevTools Console and Network, reload, and opt in to both map and weather. Confirm the page has no mixed-content warnings or missing local assets. Confirm the weather fallback by temporarily blocking its request in DevTools, then unblock and retry.
- [ ] At **360 × 640** and **414 × 896**, tap the navigation, map, weather, form, and FAQ controls. Check valid and blank form submissions with sample data. The published page should not print the sample to Console.
- [ ] Check **Application → Cookies** in a clean profile. Expect no first-party cookie from the site. Check any provider cookies after opt-in separately and record their source.
- [ ] Inspect document and asset response headers and versioned URLs. Record a Lighthouse Mobile performance and SEO baseline for the **published URL**. Local results are recorded separately in the [troubleshooting log](troubleshoot_log.md).
- [ ] Validate the published URL with W3C. Direct-input validation currently reports zero HTML errors and five CSP warnings about relative assets; browser checks show the self-hosted assets are allowed. URL validation is needed to resolve the validator's origin ambiguity without weakening CSP.
- [ ] Use a screen reader to confirm blank-submit errors are spoken and the name field receives focus. Automated accessibility checks do not verify audible announcements.
- [ ] Record the Part 4 Teams video (5–8 minutes): live URL, DevTools audit, both required mobile views, and key refactors. Use the submission document name lastname_firstname_assessmentpart4, set recording access to People in Bow Valley College, and include the recording, live URL, repo URL, troubleshooting log and maintenance plan.

**Published URL / commit / date / results:** pending owner deployment.
