#!/usr/bin/env node
/**
 * Pencilcase repository validator (zero external dependencies).
 * Checks:
 *   1. All style modules match styles/SCHEMA.md
 *   2. intelligence/COMBINATION_MATRIX.md matches each style.json (144 cells)
 *   3. All adapter files have valid frontmatter, size limits, and canonical refs
 *   4. All relative Markdown links across the repository resolve on disk
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const VALID_STATUSES = new Set(["planned", "draft", "stable", "deprecated"]);
const VALID_ENERGY = new Set(["quiet", "balanced", "bold", "expressive"]);
const VALID_DENSITY = new Set(["airy", "balanced", "dense"]);
const SEMVER_RE = /^\d+\.\d+\.\d+$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const REQUIRED_STYLE_SECTIONS = [
  "## 1. Identity & Point of View",
  "## 2. When to Use / When to Avoid",
  "## 3. Layout, Grid & Spatial Rhythm",
  "## 4. Typography",
  "## 5. Color & Surface System",
  "## 6. Surface Craft & Signature Details",
  "## 7. Component Adaptations",
  "## 8. Interaction & Motion",
  "## 9. Responsive & Accessibility Notes",
  "## 10. Common Mistakes / Anti-Patterns",
  "## 11. Pairing Guidance",
];

const MATRIX_ORDER = [
  "doodle-hand-drawn",
  "editorial-magazine",
  "retro-vintage",
  "brutalist",
  "storybook-illustrated",
  "organic-playful",
  "swiss-typographic",
  "experimental-artistic",
  "minimalist",
  "dark-atmospheric",
  "neo-futuristic",
  "collage-scrapbook",
];

const ADAPTERS = [
  { file: "adapters/agent-skills/SKILL.md", needsFrontmatter: true },
  { file: "adapters/agents-md/AGENTS.md", needsFrontmatter: false },
  { file: "adapters/cursor/.cursor/rules/pencilcase.mdc", needsFrontmatter: true },
  { file: "adapters/windsurf/.windsurf/rules/pencilcase.md", needsFrontmatter: false, maxChars: 12000 },
  { file: "adapters/copilot/.github/copilot-instructions.md", needsFrontmatter: false },
  { file: "adapters/copilot/.github/instructions/pencilcase.instructions.md", needsFrontmatter: true },
  { file: "adapters/cline/.clinerules/01-pencilcase.md", needsFrontmatter: true },
];

const errors = [];

function rel(absPath) {
  return path.relative(ROOT, absPath).replace(/\\/g, "/");
}

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdc")) out.push(full);
  }
  return out;
}

function checkStyles() {
  const stylesDir = path.join(ROOT, "styles");
  const slugs = fs
    .readdirSync(stylesDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name !== "_template")
    .map((d) => d.name)
    .sort();

  const slugSet = new Set(slugs);
  const manifests = new Map();

  for (const slug of slugs) {
    if (!SLUG_RE.test(slug)) errors.push(`[styles/${slug}] Invalid slug format`);

    const dir = path.join(stylesDir, slug);
    const jsonPath = path.join(dir, "style.json");
    const mdPath = path.join(dir, "STYLE.md");

    if (!fs.existsSync(jsonPath)) {
      errors.push(`[styles/${slug}] Missing style.json`);
      continue;
    }
    if (!fs.existsSync(mdPath)) {
      errors.push(`[styles/${slug}] Missing STYLE.md`);
      continue;
    }

    let data;
    try {
      data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
    } catch (err) {
      errors.push(`[styles/${slug}] Invalid JSON: ${err.message}`);
      continue;
    }

    manifests.set(slug, data);

    if (data.schema_version !== "1.0.0") errors.push(`[styles/${slug}] schema_version must be "1.0.0"`);
    if (data.id !== slug) errors.push(`[styles/${slug}] id "${data.id}" does not match folder name`);
    if (!data.name) errors.push(`[styles/${slug}] Missing name`);
    if (!VALID_STATUSES.has(data.status)) errors.push(`[styles/${slug}] Invalid status "${data.status}"`);
    if (!SEMVER_RE.test(data.version || "")) errors.push(`[styles/${slug}] Invalid version "${data.version}"`);
    if (!data.summary) errors.push(`[styles/${slug}] Missing summary`);

    if (!VALID_ENERGY.has(data.selection?.energy_level)) {
      errors.push(`[styles/${slug}] Invalid selection.energy_level`);
    }
    if (!VALID_DENSITY.has(data.selection?.density)) {
      errors.push(`[styles/${slug}] Invalid selection.density`);
    }
    if (!Array.isArray(data.selection?.best_for) || data.selection.best_for.length < 2) {
      errors.push(`[styles/${slug}] selection.best_for must have >= 2 items`);
    }
    if (!Array.isArray(data.selection?.avoid_for) || data.selection.avoid_for.length < 2) {
      errors.push(`[styles/${slug}] selection.avoid_for must have >= 2 items`);
    }
    if (!Array.isArray(data.selection?.tone_tags) || data.selection.tone_tags.length < 3) {
      errors.push(`[styles/${slug}] selection.tone_tags must have >= 3 items`);
    }

    for (const key of ["pairs_well_with", "use_caution_with", "avoid_with"]) {
      const list = data.compatibility?.[key];
      if (!Array.isArray(list)) {
        errors.push(`[styles/${slug}] compatibility.${key} must be an array`);
        continue;
      }
      for (const ref of list) {
        if (!slugSet.has(ref)) errors.push(`[styles/${slug}] Unknown slug "${ref}" in compatibility.${key}`);
        if (ref === slug) errors.push(`[styles/${slug}] Self-reference in compatibility.${key}`);
      }
    }

    for (const key of ["palette_strategy", "typography_strategy", "layout_strategy", "motion_character"]) {
      if (!data.aesthetics?.[key]) errors.push(`[styles/${slug}] Missing aesthetics.${key}`);
    }

    if (!Array.isArray(data.accessibility_notes) || data.accessibility_notes.length < 1) {
      errors.push(`[styles/${slug}] accessibility_notes must have >= 1 entry`);
    }
    if (!Array.isArray(data.anti_patterns) || data.anti_patterns.length < 2) {
      errors.push(`[styles/${slug}] anti_patterns must have >= 2 entries`);
    }

    const md = fs.readFileSync(mdPath, "utf8");
    for (const section of REQUIRED_STYLE_SECTIONS) {
      if (!md.includes(section)) errors.push(`[styles/${slug}/STYLE.md] Missing section "${section}"`);
    }
  }

  return manifests;
}

function checkMatrix(manifests) {
  const lines = fs.readFileSync(path.join(ROOT, "intelligence/COMBINATION_MATRIX.md"), "utf8").split(/\r?\n/);

  for (const rowSlug of MATRIX_ORDER) {
    const manifest = manifests.get(rowSlug);
    if (!manifest) continue;

    const line = lines.find((l) => l.startsWith("|") && l.includes(`\`${rowSlug}\``));
    if (!line) {
      errors.push(`[matrix] Missing row for ${rowSlug}`);
      continue;
    }

    const cells = line
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());

    for (let i = 0; i < MATRIX_ORDER.length; i++) {
      const colSlug = MATRIX_ORDER[i];
      const actual = cells[i + 1];
      let expected = "·";
      if (colSlug === rowSlug) expected = "—";
      else if (manifest.compatibility.pairs_well_with.includes(colSlug)) expected = "P";
      else if (manifest.compatibility.use_caution_with.includes(colSlug)) expected = "C";
      else if (manifest.compatibility.avoid_with.includes(colSlug)) expected = "A";

      if (actual !== expected) {
        errors.push(`[matrix] ${rowSlug} -> ${colSlug}: got "${actual}", expected "${expected}"`);
      }
    }
  }
}

function checkAdapters() {
  const refRe = /(?:<PENCILCASE_PATH>\/)?((?:core|intelligence|references)\/[A-Za-z0-9_./-]+)/g;

  for (const adapter of ADAPTERS) {
    const abs = path.join(ROOT, adapter.file);
    if (!fs.existsSync(abs)) {
      errors.push(`[adapter] Missing ${adapter.file}`);
      continue;
    }
    const raw = fs.readFileSync(abs, "utf8");
    if (adapter.needsFrontmatter && !/^---\r?\n[\s\S]+?\r?\n---/.test(raw)) {
      errors.push(`[adapter] ${adapter.file} missing valid YAML frontmatter`);
    }
    if (adapter.maxChars && raw.length > adapter.maxChars) {
      errors.push(`[adapter] ${adapter.file} exceeds ${adapter.maxChars} chars (${raw.length})`);
    }
    for (const match of raw.matchAll(refRe)) {
      const target = match[1].replace(/\/$/, "");
      if (!fs.existsSync(path.join(ROOT, target))) {
        errors.push(`[adapter] ${adapter.file} references missing path "${target}"`);
      }
    }
  }
}

function checkMarkdownLinks() {
  const linkRe = /\]\(([^)#]+)(?:#[^)]*)?\)/g;
  for (const file of walkMarkdown(ROOT)) {
    const raw = fs.readFileSync(file, "utf8");
    for (const match of raw.matchAll(linkRe)) {
      const target = match[1].trim();
      if (/^(https?:|mailto:)/.test(target)) continue;
      const resolved = path.resolve(path.dirname(file), target);
      if (!fs.existsSync(resolved)) {
        errors.push(`[link] ${rel(file)} -> ${target}`);
      }
    }
  }
}

const manifests = checkStyles();
checkMatrix(manifests);
checkAdapters();
checkMarkdownLinks();

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):\n`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `OK: ${manifests.size} styles, ${MATRIX_ORDER.length * MATRIX_ORDER.length} matrix cells, ${ADAPTERS.length} adapters, and all Markdown links valid.`
);
