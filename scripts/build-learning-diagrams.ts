import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { chromium } from "@playwright/test";
import {
	LEARNING_DIAGRAMS,
	LEARNING_SOURCES,
	type LearningDiagram,
	type LearningSource,
	type MermaidDiagramType,
	validateLearningDiagramRegistry,
} from "../src/lib/learning-diagrams/index.ts";

const runCommand = promisify(execFile);
const RENDER_VARIANTS = [
	{ suffix: "", theme: "default" },
	{ suffix: "-dark", theme: "dark" },
] as const;

const MERMAID_TYPE_HEADERS: Record<MermaidDiagramType, RegExp> = {
	mindmap: /^mindmap\b/i,
	flowchart: /^(?:flowchart|graph)\b/i,
	sequence: /^sequenceDiagram\b/i,
	state: /^stateDiagram(?:-v2)?\b/i,
	architecture: /^architecture-beta\b/i,
	c4: /^C4(?:Context|Container|Component|Dynamic|Deployment)\b/,
	class: /^classDiagram\b/i,
	"entity-relationship": /^erDiagram\b/i,
	quadrant: /^quadrantChart\b/i,
	block: /^block(?:-beta)?\b/i,
	timeline: /^timeline\b/i,
	sankey: /^sankey(?:-beta)?\b/i,
	pie: /^pie\b/i,
	"xy-chart": /^xychart(?:-beta)?\b/i,
	gantt: /^gantt\b/i,
	"git-graph": /^gitGraph\b/i,
	kanban: /^kanban\b/i,
	requirement: /^requirementDiagram\b/i,
	"user-journey": /^journey\b/i,
	radar: /^radar-beta\b/i,
	treemap: /^treemap(?:-beta)?\b/i,
	venn: /^venn-beta\b/i,
	ishikawa: /^ishikawa(?:-beta)?\b/i,
};

function getDiagramHeader(definition: string): string {
	let insideFrontmatter = false;
	for (const rawLine of definition.split(/\r?\n/)) {
		const line = rawLine.trim();
		if (line.length === 0) continue;
		if (line === "---") {
			insideFrontmatter = !insideFrontmatter;
			continue;
		}
		if (insideFrontmatter || line.startsWith("%%")) continue;
		return line;
	}
	return "";
}

interface BuildLearningDiagramSvgsOptions {
	diagrams: readonly LearningDiagram[];
	sources: readonly LearningSource[];
	outputDirectory: string;
}

interface VerifyLearningDiagramSvgsOptions {
	diagrams: readonly LearningDiagram[];
	sources: readonly LearningSource[];
	expectedDirectory: string;
}

function commandErrorDetail(error: unknown): string {
	if (
		typeof error === "object" &&
		error !== null &&
		"stderr" in error &&
		typeof error.stderr === "string" &&
		error.stderr.trim().length > 0
	) {
		return error.stderr.trim();
	}
	return error instanceof Error ? error.message : String(error);
}

function getSvgDimensions(svg: string, diagramId: string): { width: number; height: number } {
	const svgRoot = svg.match(/<svg\b[^>]*>/i)?.[0];
	const viewBox = svgRoot?.match(/\bviewBox="([^"]+)"/i)?.[1];
	const dimensions = viewBox?.trim().split(/\s+/).map(Number);
	const width = dimensions?.[2];
	const height = dimensions?.[3];
	if (!svgRoot || !width || !height || !Number.isFinite(width) || !Number.isFinite(height)) {
		throw new Error(`Generated SVG for diagram "${diagramId}" has no valid viewBox dimensions.`);
	}
	return { width, height };
}

function addIntrinsicSvgDimensions(svg: string, diagramId: string): string {
	const svgRoot = svg.match(/<svg\b[^>]*>/i)?.[0];
	if (!svgRoot) throw new Error(`Generated SVG for diagram "${diagramId}" has no root element.`);
	const { width, height } = getSvgDimensions(svg, diagramId);

	let sizedSvgRoot = svgRoot;
	for (const [attribute, value] of [
		["width", width],
		["height", height],
	] as const) {
		const attributePattern = new RegExp(`\\s${attribute}="[^"]*"`, "i");
		const dimensionAttribute = ` ${attribute}="${value}"`;
		sizedSvgRoot = attributePattern.test(sizedSvgRoot)
			? sizedSvgRoot.replace(attributePattern, dimensionAttribute)
			: sizedSvgRoot.replace(/>$/, `${dimensionAttribute}>`);
	}
	return svg.replace(svgRoot, sizedSvgRoot);
}

export async function buildLearningDiagramSvgs({
	diagrams,
	sources,
	outputDirectory,
}: BuildLearningDiagramSvgsOptions): Promise<void> {
	validateLearningDiagramRegistry(diagrams, sources);
	for (const diagram of diagrams) {
		const header = getDiagramHeader(diagram.definition);
		if (!MERMAID_TYPE_HEADERS[diagram.type].test(header)) {
			throw new Error(
				`Declared type "${diagram.type}" for diagram "${diagram.id}" does not match Mermaid header "${header}".`,
			);
		}
	}
	const resolvedOutputDirectory = resolve(outputDirectory);
	if (diagrams.length === 0) {
		await rm(resolvedOutputDirectory, { force: true, recursive: true });
		return;
	}

	const outputParent = dirname(resolvedOutputDirectory);
	await mkdir(outputParent, { recursive: true });

	const workspace = await mkdtemp(join(outputParent, ".learning-diagrams-"));
	const stagedOutputDirectory = join(workspace, "output");
	const mermaidConfigPath = join(workspace, "mermaid.config.json");
	const puppeteerConfigPath = join(workspace, "puppeteer.config.json");

	try {
		await mkdir(stagedOutputDirectory);
		await writeFile(
			mermaidConfigPath,
			JSON.stringify({
				fontFamily: "Recursive Variable",
				securityLevel: "strict",
				startOnLoad: false,
				deterministicIds: true,
				deterministicIDSeed: "practice-lab-learning-diagram",
			}),
			"utf8",
		);
		await writeFile(
			puppeteerConfigPath,
			JSON.stringify({
				executablePath: chromium.executablePath(),
				...(process.env.CI === "true" || process.env.LEARNING_DIAGRAMS_CANONICAL_CONTAINER === "1"
					? { args: ["--no-sandbox"] }
					: {}),
			}),
			"utf8",
		);

		for (const diagram of diagrams) {
			const inputPath = join(workspace, `${diagram.id}.mmd`);
			await writeFile(inputPath, diagram.definition, "utf8");

			for (const variant of RENDER_VARIANTS) {
				const svgPath = join(stagedOutputDirectory, `${diagram.id}${variant.suffix}.svg`);
				try {
					await runCommand(
						"mmdc",
						[
							"--input",
							inputPath,
							"--output",
							svgPath,
							"--configFile",
							mermaidConfigPath,
							"--puppeteerConfigFile",
							puppeteerConfigPath,
							"--theme",
							variant.theme,
							"--svgId",
							`${diagram.id}${variant.suffix || "-light"}`,
							"--quiet",
						],
						{ maxBuffer: 1024 * 1024 },
					);
				} catch (error) {
					throw new Error(
						`Failed to validate or render Mermaid diagram "${diagram.id}" (${variant.theme}): ${commandErrorDetail(error)}`,
						{ cause: error },
					);
				}

				const svg = addIntrinsicSvgDimensions(await readFile(svgPath, "utf8"), diagram.id);
				if (
					!/<svg[\s>]/i.test(svg) ||
					/<script\b|\son[a-z][\w:-]*\s*=|(?:href|xlink:href)\s*=\s*["']\s*(?:javascript:|https?:|data:text\/html)/i.test(
						svg,
					)
				) {
					throw new Error(
						`Generated ${variant.theme} SVG for diagram "${diagram.id}" is invalid or unsafe.`,
					);
				}
				await writeFile(svgPath, svg, "utf8");
			}
		}

		await rm(resolvedOutputDirectory, { force: true, recursive: true });
		await rename(stagedOutputDirectory, resolvedOutputDirectory);
	} finally {
		await rm(workspace, { force: true, recursive: true });
	}
}

function svgMismatchSummary(generatedSvg: string, versionedSvg: string): string {
	const sharedLength = Math.min(generatedSvg.length, versionedSvg.length);
	let mismatchIndex = 0;
	while (
		mismatchIndex < sharedLength &&
		generatedSvg[mismatchIndex] === versionedSvg[mismatchIndex]
	) {
		mismatchIndex += 1;
	}
	let commonSuffixLength = 0;
	while (
		commonSuffixLength < sharedLength &&
		generatedSvg[generatedSvg.length - commonSuffixLength - 1] ===
			versionedSvg[versionedSvg.length - commonSuffixLength - 1]
	) {
		commonSuffixLength += 1;
	}
	const context = (svg: string, index: number) =>
		JSON.stringify(
			svg
				.slice(Math.max(0, index - 40), index + 80)
				.replace(/[A-Za-z0-9+/]{40,}={0,2}/g, "[base64 redacted]"),
		);
	const generatedLastDifference = generatedSvg.length - commonSuffixLength;
	const versionedLastDifference = versionedSvg.length - commonSuffixLength;

	return `first differing character ${mismatchIndex}; common suffix length ${commonSuffixLength}; generated length ${generatedSvg.length}; versioned length ${versionedSvg.length}; generated first context ${context(generatedSvg, mismatchIndex)}; versioned first context ${context(versionedSvg, mismatchIndex)}; generated last context ${context(generatedSvg, generatedLastDifference)}; versioned last context ${context(versionedSvg, versionedLastDifference)}`;
}

export async function verifyLearningDiagramSvgs({
	diagrams,
	sources,
	expectedDirectory,
}: VerifyLearningDiagramSvgsOptions): Promise<void> {
	const temporaryDirectory = await mkdtemp(join(tmpdir(), "learning-diagrams-check-"));
	const generatedDirectory = join(temporaryDirectory, "generated");
	try {
		await buildLearningDiagramSvgs({ diagrams, sources, outputDirectory: generatedDirectory });

		const expectedFiles = diagrams
			.flatMap((diagram) => RENDER_VARIANTS.map((variant) => `${diagram.id}${variant.suffix}.svg`))
			.sort();
		const versionedFiles = (await readdir(expectedDirectory, { withFileTypes: true }))
			.filter((entry) => entry.isFile() && entry.name.endsWith(".svg"))
			.map((entry) => entry.name)
			.sort();
		if (JSON.stringify(versionedFiles) !== JSON.stringify(expectedFiles)) {
			throw new Error(
				`Versioned learning diagram SVG files do not match the registry. Expected: ${expectedFiles.join(", ")}; found: ${versionedFiles.join(", ")}.`,
			);
		}

		for (const fileName of expectedFiles) {
			const [generatedSvg, versionedSvg] = await Promise.all([
				readFile(join(generatedDirectory, fileName), "utf8"),
				readFile(join(expectedDirectory, fileName), "utf8"),
			]);
			const diagramId = fileName.endsWith("-dark.svg")
				? fileName.slice(0, -"-dark.svg".length)
				: fileName.slice(0, -".svg".length);
			const diagram = diagrams.find((item) => item.id === diagramId);
			if (!diagram) throw new Error(`No diagram registry entry for SVG "${fileName}".`);
			const dimensions = getSvgDimensions(generatedSvg, diagram.id);
			if (
				Math.round(dimensions.width) !== diagram.imageWidth ||
				Math.round(dimensions.height) !== diagram.imageHeight
			) {
				throw new Error(
					`Generated SVG dimensions for diagram "${diagram.id}" do not match the registry (generated ${Math.round(dimensions.width)}×${Math.round(dimensions.height)}, raw ${dimensions.width}×${dimensions.height}; expected ${diagram.imageWidth}×${diagram.imageHeight}).`,
				);
			}
			if (generatedSvg !== versionedSvg) {
				throw new Error(
					`Versioned learning diagram SVG "${fileName}" is stale (${svgMismatchSummary(generatedSvg, versionedSvg)}). Regenerate it with the pinned Mermaid CLI.`,
				);
			}
		}
	} finally {
		await rm(temporaryDirectory, { force: true, recursive: true });
	}
}

async function main(): Promise<void> {
	if (process.argv.includes("--check")) {
		await verifyLearningDiagramSvgs({
			diagrams: LEARNING_DIAGRAMS,
			sources: LEARNING_SOURCES,
			expectedDirectory: resolve("public/learning-diagrams"),
		});
		return;
	}

	await buildLearningDiagramSvgs({
		diagrams: LEARNING_DIAGRAMS,
		sources: LEARNING_SOURCES,
		outputDirectory: resolve("public/learning-diagrams"),
	});
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
	main().catch((error: unknown) => {
		console.error(error);
		process.exitCode = 1;
	});
}
