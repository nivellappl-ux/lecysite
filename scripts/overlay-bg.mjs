// Gera o overlay decorativo dos fundos escuros do Lecy Pay (preto e branco).
// Composição original: brilhos desfocados em prata/grafite + barras verticais
// subtis na base (leitura abstrata de "movimentos"/volume de pagamentos).
// Uso: node scripts/overlay-bg.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const W = 1920;
const H = 760;

// gerador pseudo-aleatório determinístico (o resultado é sempre igual)
let seed = 20261129;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

// barras: colunas espaçadas, alturas a crescer suavemente para a direita
const bars = [];
const cols = 34;
for (let i = 0; i < cols; i++) {
  const x = 40 + i * ((W - 80) / cols) + rand() * 18;
  const trend = 0.35 + (i / cols) * 0.5; // sobe da esquerda para a direita
  const body = Math.round(40 + rand() * 140 * trend);
  const wick = Math.round(body + 30 + rand() * 120 * trend);
  const top = Math.round(H - 70 - trend * 260 - rand() * 120);
  const bw = 22 + Math.round(rand() * 10);
  const cx = x + bw / 2;
  bars.push(
    `<rect x="${x.toFixed(1)}" y="${top}" width="${bw}" height="${body}" rx="3"/>`,
    `<rect x="${(cx - 1.2).toFixed(1)}" y="${top - Math.round((wick - body) / 2)}" width="1.6" height="${wick}"/>`,
  );
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
  <defs>
    <filter id="b1" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="170"/></filter>
    <filter id="b2" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="130"/></filter>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.45" stop-color="#fff" stop-opacity="1"/>
      <stop offset="1" stop-color="#fff" stop-opacity="1"/>
    </linearGradient>
    <mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
  </defs>
  <!-- brilhos (prata e grafite, sem cor) -->
  <ellipse cx="1380" cy="790" rx="560" ry="420" fill="#8a8f98" fill-opacity="0.55" filter="url(#b1)"/>
  <ellipse cx="420" cy="820" rx="640" ry="380" fill="#c9ccd1" fill-opacity="0.32" filter="url(#b1)"/>
  <ellipse cx="900" cy="980" rx="420" ry="260" fill="#ffffff" fill-opacity="0.22" filter="url(#b2)"/>
  <!-- barras subtis -->
  <g fill="#ffffff" fill-opacity="0.045" mask="url(#m)">
    ${bars.join("\n    ")}
  </g>
</svg>
`;

mkdirSync("public/sites/lecypay/bg", { recursive: true });
writeFileSync("public/sites/lecypay/bg/overlay-dark.svg", svg);
console.log("overlay-dark.svg", svg.length, "bytes");
