import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="96" fill="#0a1220"/>
  <rect x="44" y="44" width="424" height="424" rx="64" fill="none" stroke="#22d3ee" stroke-opacity="0.45" stroke-width="12"/>
  <path d="M112 140 172 376 232 140" fill="none" stroke="#22d3ee" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M292 376V140L392 376V140" fill="none" stroke="#e9eff8" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

await mkdir("public", { recursive: true });

for (const size of [192, 512]) {
  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(`public/icon-${size}.png`);
}

await sharp(Buffer.from(svg))
  .resize(180, 180)
  .png({ compressionLevel: 9 })
  .toFile("public/apple-touch-icon.png");

await sharp("public/og-image.jpg")
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, progressive: true, mozjpeg: true })
  .toFile("public/og-image.optimized.jpg");

console.log("Generated icons and optimized social image.");
