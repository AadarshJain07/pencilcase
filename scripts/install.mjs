#!/usr/bin/env node
/**
 * Pencilcase one-command installer (zero dependencies).
 *
 * Usage:
 *   node scripts/install.mjs claude [--global] [--dest <dir>]
 *   node scripts/install.mjs antigravity [--global] [--dest <dir>]
 *   node scripts/install.mjs cursor [--dest <dir>]
 *   node scripts/install.mjs windsurf [--dest <dir>]
 *   node scripts/install.mjs copilot [--dest <dir>]
 *   node scripts/install.mjs cline [--dest <dir>]
 *   node scripts/install.mjs agents-md [--dest <dir>]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith("-"));
const isGlobal = args.includes("--global");
const destIdx = args.indexOf("--dest");
const baseDest = destIdx !== -1 && args[destIdx + 1] ? path.resolve(args[destIdx + 1]) : process.cwd();

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  fs.cpSync(src, dst, { recursive: true, force: true });
}

function copyRuleWithPath(srcFile, dstFile) {
  fs.mkdirSync(path.dirname(dstFile), { recursive: true });
  const content = fs.readFileSync(srcFile, "utf8").replaceAll("<PENCILCASE_PATH>", ROOT.replace(/\\/g, "/"));
  fs.writeFileSync(dstFile, content, "utf8");
}

function usage() {
  console.log("Usage: node scripts/install.mjs <claude|antigravity|cursor|windsurf|copilot|cline|agents-md> [--global] [--dest <dir>]");
}

if (!target) {
  usage();
  process.exit(1);
}

switch (target) {
  case "claude":
  case "antigravity": {
    const skillDir = isGlobal
      ? target === "claude"
        ? path.join(os.homedir(), ".claude", "skills", "pencilcase")
        : path.join(os.homedir(), ".gemini", "config", "skills", "pencilcase")
      : path.join(baseDest, target === "claude" ? ".claude" : ".agents", "skills", "pencilcase");
    fs.mkdirSync(skillDir, { recursive: true });
    fs.copyFileSync(path.join(ROOT, "adapters/agent-skills/SKILL.md"), path.join(skillDir, "SKILL.md"));
    for (const dir of ["core", "intelligence", "styles", "references"]) {
      copyDir(path.join(ROOT, dir), path.join(skillDir, dir));
    }
    console.log(`Installed Pencilcase for ${target} -> ${skillDir}`);
    break;
  }
  case "cursor": {
    const out = path.join(baseDest, ".cursor/rules/pencilcase.mdc");
    copyRuleWithPath(path.join(ROOT, "adapters/cursor/.cursor/rules/pencilcase.mdc"), out);
    console.log(`Installed Cursor rule -> ${out}`);
    break;
  }
  case "windsurf": {
    const out = path.join(baseDest, ".windsurf/rules/pencilcase.md");
    copyRuleWithPath(path.join(ROOT, "adapters/windsurf/.windsurf/rules/pencilcase.md"), out);
    console.log(`Installed Windsurf rule -> ${out}`);
    break;
  }
  case "copilot": {
    const out = path.join(baseDest, ".github/instructions/pencilcase.instructions.md");
    copyRuleWithPath(path.join(ROOT, "adapters/copilot/.github/instructions/pencilcase.instructions.md"), out);
    console.log(`Installed Copilot instructions -> ${out}`);
    break;
  }
  case "cline": {
    const out = path.join(baseDest, ".clinerules/01-pencilcase.md");
    copyRuleWithPath(path.join(ROOT, "adapters/cline/.clinerules/01-pencilcase.md"), out);
    console.log(`Installed Cline rule -> ${out}`);
    break;
  }
  case "agents-md": {
    const out = path.join(baseDest, "AGENTS.md");
    copyRuleWithPath(path.join(ROOT, "adapters/agents-md/AGENTS.md"), out);
    console.log(`Installed AGENTS.md -> ${out}`);
    break;
  }
  default:
    console.error(`Unknown target: ${target}`);
    usage();
    process.exit(1);
}
