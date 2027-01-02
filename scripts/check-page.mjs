#!/usr/bin/env node
/**
 * Pencilcase static page checker (zero dependencies).
 * Usage: node scripts/check-page.mjs <path-to-file.html>
 *
 * Checks measurable basics that agents frequently skip:
 *   - Missing viewport meta tag / <html lang="...">
 *   - Missing :focus-visible styles
 *   - Missing prefers-reduced-motion rule when transitions/animations exist
 *   - Inline SVGs missing aria-hidden="true" OR role="img"/aria-label/<title>
 *   - <img> tags missing alt attribute
 *   - Dead href="" or broken local file links
 *   - Potential contrast failures between declared --bg / --ink / --muted tokens
 *   - Tiny literal font-size (< 12px)
 */

import fs from "node:fs";
import path from "node:path";

const target = process.argv[2];
if (!target) {
  console.error("Usage: node scripts/check-page.mjs <file.html>");
  process.exit(1);
}

const abs = path.resolve(target);
if (!fs.existsSync(abs)) {
  console.error(`File not found: ${abs}`);
  process.exit(1);
}

const html = fs.readFileSync(abs, "utf8");
const dir = path.dirname(abs);
const issues = [];
const warnings = [];

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance([r, g, b]) {
  const toLin = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
}

function contrastRatio(hexA, hexB) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return null;
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// 1. Document basics
if (!/<html[^>]*\blang=/i.test(html)) issues.push("Missing lang attribute on <html>");
if (!/<meta[^>]*name=["']viewport["']/i.test(html)) issues.push("Missing responsive viewport meta tag");

// 2. Focus & reduced motion
if (!/:focus-visible\b/.test(html)) issues.push("Missing :focus-visible style rule");
if (/(transition\s*:|animation\s*:|@keyframes)/i.test(html) && !/prefers-reduced-motion/i.test(html)) {
  issues.push("Uses transitions/animations without @media (prefers-reduced-motion: reduce)");
}

// 3. Inline SVGs
for (const m of html.matchAll(/<svg\b([^>]*)>([\s\S]*?)<\/svg>/gi)) {
  const attrs = m[1];
  const body = m[2];
  const isHidden = /aria-hidden=["']true["']/i.test(attrs);
  const isLabeled = /role=["']img["']/i.test(attrs) && (/aria-label=/i.test(attrs) || /<title>/i.test(body));
  if (!isHidden && !isLabeled) {
    issues.push('Inline <svg> missing aria-hidden="true" or role="img" + aria-label/<title>');
  }
}

// 4. <img> alt attributes
for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
  if (!/\balt=/i.test(m[1])) issues.push("<img> element missing alt attribute");
}

// 5. Dead links & local targets
for (const m of html.matchAll(/\bhref=["']([^"']*)["']/gi)) {
  const href = m[1].trim();
  if (href === "" || href === "#") {
    warnings.push(`Empty/placeholder href="${href}"`);
    continue;
  }
  if (/^(https?:|mailto:|tel:|data:|#)/.test(href)) continue;
  const cleanHref = href.split("#")[0].split("?")[0];
  if (cleanHref && !fs.existsSync(path.resolve(dir, cleanHref))) {
    issues.push(`Broken local link href="${href}"`);
  }
}

// 6. Token contrast heuristic (extract --bg / --paper / --cream / --ink / --muted hex vars)
const vars = {};
for (const m of html.matchAll(/--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g)) {
  vars[m[1]] = m[2];
}
const bgKey = ["bg", "paper", "cream", "canvas", "surface"].find((k) => vars[k]);
if (bgKey) {
  for (const fgKey of ["ink", "muted", "text"]) {
    if (!vars[fgKey]) continue;
    const ratio = contrastRatio(vars[bgKey], vars[fgKey]);
    if (ratio !== null && ratio < 4.5) {
      issues.push(`Low contrast: --${fgKey} (${vars[fgKey]}) on --${bgKey} (${vars[bgKey]}) = ${ratio.toFixed(2)}:1 (< 4.5:1)`);
    }
  }
}

// 7. Tiny literal px font sizes
for (const m of html.matchAll(/font-size\s*:\s*([0-9.]+)px/gi)) {
  const px = parseFloat(m[1]);
  if (px < 12) warnings.push(`Small literal font-size: ${px}px (< 12px)`);
}

// 8. Horizontal overflow safeguard check for rotated elements
if (/rotate\(/.test(html) && !/overflow-x\s*:\s*(clip|hidden)/.test(html)) {
  warnings.push("Uses rotate() without overflow-x: clip/hidden — verify 360px horizontal overflow");
}

console.log(`Checked: ${path.relative(process.cwd(), abs)}`);
if (issues.length === 0 && warnings.length === 0) {
  console.log("OK: 0 issues, 0 warnings.");
  process.exit(0);
}
for (const i of issues) console.log(`  ISSUE: ${i}`);
for (const w of warnings) console.log(`  WARN : ${w}`);
if (issues.length > 0) process.exit(1);
