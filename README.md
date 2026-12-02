# Lodhi Medical Store

The public website for Lodhi Medical Store in Sanjay Enclave, Sector 52,
Faridabad, Haryana. It helps nearby customers find store information, browse
healthcare services and product categories, and contact the store about orders
and delivery availability.

## Technology

- Next.js App Router with React and TypeScript
- Tailwind CSS
- Framer Motion and Lucide icons

## Getting started

Use the Node.js version supported by the installed Next.js release.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create and validate a production build |
| `npm run start` | Serve the production build locally |

## Routes

- `/` — Home
- `/about` — About the store
- `/services` — Store services
- `/categories` — Product categories
- `/health-checkups` — Health checkup information
- `/home-delivery` — Delivery enquiries
- `/gallery` — Store gallery
- `/contact` — Contact information and directions
- `/privacy-policy`, `/return-policy`, `/terms-and-conditions` — Store policies

The sitemap and crawler rules are generated at `/sitemap.xml` and `/robots.txt`.

## SEO and analytics configuration

Set environment variables in the deployment environment (or a local `.env.local`
file):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical website origin; defaults to `https://lodhimedicalstore.com` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID in the `G-...` format |

Without a valid GA4 measurement ID, analytics scripts are not loaded. The
website tracks phone, WhatsApp, directions, and medicine inquiry interactions;
it does not send prescription details or patient information as analytics
event data.

Shared local SEO keywords and page metadata are configured in
`src/data/seo.ts`. Store identity, address, opening hours, Maps URL, and website
origin are configured in `src/data/site.ts`. Verify business details and
delivery coverage with the store before updating or publishing them.

After deployment, verify the production domain in Google Search Console and
submit `https://<your-domain>/sitemap.xml`. Add the production environment
variables in the hosting provider before deployment.

## Rendering and performance

Next.js statically prerenders the public routes during production builds. Below
the homepage hero, sections are dynamically imported with server rendering
preserved. Shared interactive components use React memoization where
appropriate. Next.js image loading is used for responsive images, with the
homepage hero prioritized and non-critical images left to lazy-load by default.
The App Router loading UI is in `src/app/loading.tsx`.

## Deployment

Build the site and start the production server with:

```bash
npm run build
npm run start
```

The project can also be deployed to any hosting platform that supports the
current Next.js App Router build.
