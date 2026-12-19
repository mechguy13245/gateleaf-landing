// Renders one page of a Japan visa itinerary (Schedule of Stay) PDF into the
// preview image shown on the landing page, and copies the PDF beside it as the
// downloadable sample. Both files are published, so only ever pass a PDF made
// from fictional bookings. See "Itinerary preview" in the README.
//
//   node scripts/render-itinerary-preview.mjs <schedule.pdf> [options]
//
//   --page <n>       page to render (default 1)
//   --width <px>     output width in pixels (default 960)
//   --quality <q>    WebP quality from 1 to 100 (default 80)
//   --out <file>     preview image (default public/itinerary-preview.webp)
//   --pdf-out <file> sample PDF copy (default public/sample-japan-visa-itinerary.pdf)
//
// The renderer isn't a project dependency, so deploys stay lean. Install the
// pinned versions first: npm install --no-save pdfjs-dist@6.5.438 @napi-rs/canvas@1.2.1
import { copyFile, mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const renderer = "pdfjs-dist@6.5.438 @napi-rs/canvas@1.2.1";
const usage = "Usage: node scripts/render-itinerary-preview.mjs <schedule.pdf> [--page 1] [--width 960] [--quality 80] [--out file.webp] [--pdf-out file.pdf]";

function fail(message) {
  console.error(message + "\n" + usage);
  process.exit(1);
}

function whole(value, name, min, max) {
  const number = Number(value);
  if (!Number.isInteger(number) || number < min || number > max) fail(`--${name} must be a whole number from ${min} to ${max}.`);
  return number;
}

let parsed;
try {
  parsed = parseArgs({
    allowPositionals: true,
    options: {
      page: { type: "string", default: "1" },
      width: { type: "string", default: "960" },
      quality: { type: "string", default: "80" },
      out: { type: "string", default: "public/itinerary-preview.webp" },
      "pdf-out": { type: "string", default: "public/sample-japan-visa-itinerary.pdf" },
    },
  });
} catch (error) {
  fail(error.message);
}
const { values, positionals } = parsed;
if (positionals.length !== 1) fail("Pass exactly one PDF path.");

const source = path.resolve(positionals[0]);
const pageNumber = whole(values.page, "page", 1, 100);
const width = whole(values.width, "width", 320, 2400);
const quality = whole(values.quality, "quality", 1, 100);
const out = path.resolve(root, values.out);
const pdfOut = path.resolve(root, values["pdf-out"]);
if (path.extname(out).toLowerCase() !== ".webp") fail("--out must end in .webp.");

const bytes = await readFile(source).catch(() => fail(`Can't read ${source}.`));
if (bytes.subarray(0, 5).toString("latin1") !== "%PDF-") fail(`${source} is not a PDF.`);

const [{ createCanvas }, pdfjs] = await Promise.all([
  import("@napi-rs/canvas"),
  import("pdfjs-dist/legacy/build/pdf.mjs"),
]).catch(() => fail(`Install the PDF renderer first: npm install --no-save ${renderer}`));
const fonts = path.join(root, "node_modules/pdfjs-dist/");
const task = pdfjs.getDocument({
  data: new Uint8Array(bytes),
  verbosity: pdfjs.VerbosityLevel.ERRORS,
  useWorkerFetch: false,
  useSystemFonts: false,
  standardFontDataUrl: fonts + "standard_fonts/",
  cMapUrl: fonts + "cmaps/",
  cMapPacked: true,
});
const doc = await task.promise;
if (pageNumber > doc.numPages) fail(`The PDF has ${doc.numPages} page(s); --page ${pageNumber} is out of range.`);

const pageCount = doc.numPages;
const page = await doc.getPage(pageNumber);
const sheet = page.getViewport({ scale: 1 });
const viewport = page.getViewport({ scale: width / sheet.width });
const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
await page.render({ canvas, viewport, background: "#ffffff" }).promise;
const image = await canvas.encode("webp", quality);

// Print the page's first lines so a person can confirm they rendered the
// intended, fictional document before publishing it.
const text = await page.getTextContent();
const lines = text.items
  .map((item) => ("str" in item ? item.str.trim() : ""))
  .filter(Boolean)
  .slice(0, 6);

await mkdir(path.dirname(out), { recursive: true });
await writeFile(out, image);
if (path.resolve(source) !== pdfOut) {
  await mkdir(path.dirname(pdfOut), { recursive: true });
  await copyFile(source, pdfOut);
}
await task.destroy();

const kb = (size) => (size / 1024).toFixed(1) + " KB";
console.log(`Rendered page ${pageNumber} of ${pageCount} at ${canvas.width}×${canvas.height}px.`);
console.log(`Wrote ${path.relative(root, out)} (${kb(image.length)}) and ${path.relative(root, pdfOut)} (${kb((await stat(pdfOut)).size)}).`);
console.log("First lines: " + lines.join(" · "));
console.log("Check that every name and booking in the PDF is fictional, then review the alt text and caption in app/itinerary.tsx.");
