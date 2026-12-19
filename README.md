# Gateleaf

The landing site for Gateleaf, Helion Studio’s Japan trip planner and visa paperwork assistant for travellers who apply at VFS New Delhi. It makes one promise, the same one the app opens with: plan Japan, then get your visa papers right. Try changing the arrival date on a fictional New Delhi to Tokyo trip to see how it affects a hotel booking, insurance dates and the Japan visa itinerary, then look at a real itinerary export.

[Desktop preview](docs/desktop.webp) · [Full mobile preview](docs/mobile.webp) · [Illustrations and prompts](docs/artwork.md) · [Decisions](docs/decisions.md)

![Gateleaf landing page with a view of Mount Fuji](docs/desktop.webp)

## Run locally

Use Node.js 22.16 or newer in the 22.x line.

```sh
npm ci
npm run dev
```

Open [localhost on port 3003](http://localhost:3003). For a production build, run `npm run build` followed by `npm run start`.

## Scope

The sample runs locally in the browser. January 12 matches all three example dates. January 11 flags all three documents. January 13 leaves insurance unchanged. The rules live in [app/checks.ts](app/checks.ts).

The preview accepts no file uploads and performs no immigration assessment or real booking changes. It needs no model credentials, database or API keys.

On localhost or 127.0.0.1, Plan my trip and Sign in open the workspace on the same host at port 3026. Plan my trip uses the app’s own label for the action it opens. Run gateleaf-app alongside this site. For an available public workspace set `GATELEAF_APP_ORIGIN` to its HTTPS origin at runtime. Public hosts without a configured origin retain the preview path and never send a visitor to their own localhost.

Pricing is free during the pilot, with a planned ₹799 per trip for up to four travellers that is not charged today. The figures live in [app/pricing.ts](app/pricing.ts) and mirror the app’s pricing screen. Every rupee sign is set in the system font through [app/money.tsx](app/money.tsx), because the bundled fonts only carry ₹ in extra latin-ext files.

The [privacy policy](app/privacy/page.tsx) and [terms](app/terms/page.tsx) describe the app’s documented behaviour. Statements they share with the FAQ, such as the AI service, retention and the checklist scope, live in [app/legal.ts](app/legal.ts). Update them together with the app, and change the effective date when the meaning changes.

Early access opens a prefilled email draft to `team@helion.agency`. Visitors must send the email themselves and can copy the address if they do not have a mail app configured. To change the recipient, set `NEXT_PUBLIC_CONTACT_EMAIL` before building. Only use a public contact address.

## Search discovery

The landing page allows all crawlers, including Googlebot, through `/robots.txt`. Set `GATELEAF_LANDING_ORIGIN` at runtime to the public HTTPS origin of this landing site, separate from the workspace. Restart the server after setting it. The home page, privacy policy and terms then include their own canonical links and Open Graph URLs, and `/robots.txt` points to `/sitemap.xml`, which lists exactly those three pages.

For local development, leave this variable unset. With a missing or invalid origin the page stays crawlable, absolute discovery links are omitted and `/sitemap.xml` returns 404. The site never derives a public URL from the incoming Host header.

## Itinerary preview

The home page shows the first page of a real Japan visa itinerary (Schedule of Stay) export, [public/itinerary-preview.webp](public/itinerary-preview.webp), and links the matching [sample PDF](public/sample-japan-visa-itinerary.pdf). Both are published, so only ever use a PDF made from fictional bookings. The current sample was exported with gateleaf-app’s own exporter; its fictional rows are listed in [docs/artwork.md](docs/artwork.md#japan-visa-itinerary-preview).

When the app’s itinerary layout changes, export the fictional schedule again from gateleaf-app and regenerate both files. The PDF renderer isn’t a project dependency, so Vercel builds don’t install it. Add the pinned versions to your local `node_modules` first:

```sh
npm install --no-save pdfjs-dist@6.5.438 @napi-rs/canvas@1.2.1
node scripts/render-itinerary-preview.mjs path/to/schedule.pdf
```

The script renders page 1 at 960 pixels wide as a WebP at quality 80 (about 50 KB) and copies the PDF beside it. Use `--page`, `--width`, `--quality`, `--out` and `--pdf-out` to change those defaults. It prints the page’s first lines so you can confirm you rendered the intended document. Afterwards, check that the alt text and caption in [app/itinerary.tsx](app/itinerary.tsx) still describe the image, and look at the section on a phone and a desktop. The image size comes from the file, so a new export cannot shift the layout.

## Deploy to Vercel

The `gateleaf-landing` project uses Next.js, Node.js 22 and the repository root. Production releases use `main`. Configure these public values on the Vercel project before deploying:

| Variable | Value |
| --- | --- |
| `GATELEAF_LANDING_ORIGIN` | `https://gateleaf-landing.vercel.app` |
| `GATELEAF_APP_ORIGIN` | The available public HTTPS workspace origin |

The landing site needs no Supabase credentials, management token or database secret. Local `.env` files remain ignored by Git and are explicitly excluded from Vercel uploads. `vercel.json` records the framework, build and install commands. Inspect uploads with `vercel deploy --dry --json` before a CLI release.

Once both sites are available, verify the public landing responses and workspace links:

```sh
node scripts/verify-deployment.mjs https://gateleaf-landing.vercel.app https://gateleaf-app.vercel.app
```

## Verification

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

In the browser, try each sample date, check the navigation on a narrow screen, verify both app links and the fallback early access dialog, and expand each FAQ. The early access link should open an email draft without sending it. Open the sample itinerary PDF, the privacy policy and the terms from the page and the footer, and check the legal pages on a phone.

The site uses Next.js App Router and TypeScript. DM Sans and Newsreader are bundled locally through Fontsource. The artwork and custom icon are included in the repository.
