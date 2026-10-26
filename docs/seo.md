# SEO and deployment

## Build and verify

Use Node.js 20.9 or newer and install the locked dependencies:

```sh
npm ci
npm run build
npm run lint
npm run check:seo
```

`npm run dev` and `npm run build` generate responsive WebP images before Next.js runs. The exported website is in `out/`. `next start` does not serve a static export; use a static web server or the hosting provider's preview.

## Dependency security

The pre-release review on 26 October 2026 updated Next.js to 16.4.3, Sharp to 0.35.5 and PostCSS to 8.5.32, and refreshed compatible transitive dependencies. `@tailwindcss/typography` pins an older selector parser, so the scoped npm override selects the patched 6.x parser without changing the typography plugin. Keep that override until the plugin updates its dependency. The complete dependency audit reported zero vulnerabilities after these updates. Install with `npm ci` to reproduce the reviewed lockfile; recheck with `npm audit` before future releases.

The image script reads the CMS JSON in `data/`, preserves original uploads and creates content-hashed variants in `public/optimized/`, a mapping in `lib/generated-media.json`, and a JPEG social preview. Commit these generated files alongside source changes when updating the CMS images. Missing local image files fail the build rather than publishing broken images. External image URLs fall back to the original URL; supply local images for automatic optimization.

## Hosting and caching

The production response headers inspected on 26 October 2026 identify **Vercel**, with `https://adav33ze.com/` redirecting to **https://www.adav33ze.com/**. The repository also contains a Netlify configuration. Both hosting configurations now cache content-hashed WebP variants for one year. Original media have shorter caching because CMS uploads can reuse their names. HTML retains the hosting provider's revalidation behavior.

Keep `lib/seo.ts` synchronized with the actual primary domain. Every canonical, social URL, sitemap entry and structured-data URL uses the `www` domain with trailing slashes. The sitemap includes services, all projects and all journal posts, and does not pretend every deployment is a content update.

Next.js inlines the Tailwind stylesheet using its documented `experimental.inlineCss` option to remove the initial render-blocking stylesheet request. This trades separate stylesheet caching for faster first rendering and increases HTML size. Fonts remain self-hosted through `next/font` with `display: swap`. GSAP scroll effects are split from the initial application code, and hero copy stays visible while they load. The decorative hero video starts after hydration; a responsive poster displays immediately, with a still image for reduced motion, data saving or blocked autoplay.

## Analytics

The owner supplied **G-BE97PH1MJE**. It is configured in `app/components/Analytics.tsx` and loads after the page becomes interactive. `NEXT_PUBLIC_GA_MEASUREMENT_ID` can override it at build time; an empty override disables Analytics. Public measurement IDs are not passwords.

In the Google Analytics web data stream, enable Enhanced Measurement → Page views → **Page changes based on browser history events**, along with page loads. Next.js navigation uses browser history. The site relies on Google's automatic page views and does not also send manual page views, avoiding double counts. After deployment, verify an initial visit and a client navigation in Realtime/DebugView. Local and preview browsing can appear in Analytics; filter development traffic when testing.

Reference: https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications

## Search Console

The owner confirmed that ownership verification is already complete. Keep that verification method in place; no additional HTML token is needed. After deployment, submit the updated sitemap. The instructions below are only for changing or restoring verification later.

1. Open https://search.google.com/search-console/ and add a **URL-prefix** property for `https://www.adav33ze.com/`.
2. Select **HTML tag** and copy the `content` value from Google's verification meta tag.
3. Set `GOOGLE_SITE_VERIFICATION` in the hosting provider's build environment, then rebuild and deploy. For a local build, copy `.env.example` to `.env.local` and set the value there.
4. Confirm the published home page contains `<meta name="google-site-verification" content="...">`, then click **Verify** in Search Console.
5. Submit `https://www.adav33ze.com/sitemap.xml` and inspect the home page, a project, and a journal post.

Alternatively, a **Domain** property can be verified through the DNS TXT record Google supplies; that does not require an HTML tag. Keep verification records or tags in place after verification.

Reference: https://support.google.com/webmasters/answer/9008080

## Post-deployment checks

- Verify the bare domain still redirects to the `www` domain.
- Fetch the home, project, journal and services pages and inspect their canonical and social tags.
- Request an unknown URL and unknown project/article slugs. Each must return HTTP 404 and the custom recovery page, with `noindex`.
- Confirm a WebP response under `/optimized/` has `Cache-Control: public, max-age=31536000, immutable`.
- Check Analytics Realtime, then verify ownership and submit the sitemap in Search Console.
- Run Lighthouse/PageSpeed Insights on the deployed URL, and monitor Core Web Vitals as field data accumulates. Asset-byte reductions and successful builds do not establish a Lighthouse score or a ranking improvement.

The deployment account must have access to the repository and hosting project. Do not put account passwords or deployment tokens in tracked files.
