#!/usr/bin/env node
/**
 * generate-cpq-banks.mjs
 *
 * Reads the CPQ raw snapshot and generates TypeScript question bank files
 * for each certification. Also generates the combined CCDV-F bank.
 *
 * Uses JSON.stringify for all string emission to guarantee valid TS output.
 * Output is deterministic — no timestamps in generated files.
 * After writing, formats all generated files with the project's Biome so the
 * output already satisfies `pnpm exec biome check .`.
 *
 * Usage:
 *   node scripts/generate-cpq-banks.mjs
 */

import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generateCpqBanks } from "./lib/cpq-generator.mjs";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const snapshotPath = resolve(projectRoot, "tmp", "cpq-raw-snapshot.json");
const sourceDir = resolve(projectRoot, "src", "certifications");

console.log("Reading snapshot…");
const snapshot = readFileSync(snapshotPath, "utf-8");
generateCpqBanks(snapshot, sourceDir);
