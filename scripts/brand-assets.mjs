// Gera os derivados da marca Lecy Pay a partir dos dois logos fornecidos.
import sharp from "sharp";
const B = "public/sites/lecypay/brand";
const wm = await sharp(`${B}/lecypay-wordmark.webp`).trim({ threshold: 1 }).toBuffer({ resolveWithObject: true });
await sharp(wm.data).webp({ quality: 95 }).toFile(`${B}/wordmark-light.webp`);
// versão escura para fundos claros: RGB invertido, alfa preservado
await sharp(wm.data).negate({ alpha: false }).webp({ quality: 95 }).toFile(`${B}/wordmark-dark.webp`);
const ic = await sharp(`${B}/lecypay-icon.webp`).trim({ threshold: 10 }).toBuffer({ resolveWithObject: true });
await sharp(ic.data).webp({ quality: 95 }).toFile(`${B}/icon.webp`);
await sharp(ic.data).resize(512, 512, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile("src/app/icon.png");
await sharp(ic.data).resize(180, 180, { fit: "contain", background: "#ffffff" }).flatten({ background: "#ffffff" }).png().toFile("src/app/apple-icon.png");
// Open Graph 1200x630
const icon = await sharp(ic.data).resize(260, 260, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
const word = await sharp(wm.data).resize({ width: 560 }).png().toBuffer();
const wmMeta = await sharp(word).metadata();
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g" cx="80%" cy="100%" r="80%"><stop offset="0" stop-color="#5b5f66"/><stop offset="1" stop-color="#0c0d0f"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/><text x="120" y="520" font-family="Arial, sans-serif" font-size="34" fill="#c9cdd3">Carteira digital e pagamentos em Angola</text></svg>`);
await sharp(bg).composite([{ input: icon, left: 120, top: 150 }, { input: word, left: 430, top: 280 - Math.round((wmMeta.height ?? 0) / 2) }]).png().toFile("src/app/opengraph-image.png");
console.log("wordmark", wm.info.width, wm.info.height, "icon", ic.info.width, ic.info.height);
