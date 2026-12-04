import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
	buildLearningDiagramSvgs,
	verifyLearningDiagramSvgs,
} from "../../scripts/build-learning-diagrams";
import {
	LEARNING_DIAGRAMS,
	LEARNING_SOURCES,
	type LearningDiagram,
	type LearningSource,
	validateLearningDiagramRegistry,
} from "../../src/lib/learning-diagrams";

const source: LearningSource = {
	id: "synthetic-source",
	title: "Synthetic test source",
	url: "https://example.test/synthetic-source",
};

const diagram: LearningDiagram = {
	id: "synthetic-flow",
	title: "Synthetic flow",
	description: "A synthetic flow used only by automated tests.",
	imageWidth: 1,
	imageHeight: 1,
	notePath: "ccdv-f/test/synthetic-flow",
	learningObjectives: ["test objective"],
	textAlternative: "A synthetic flow from start to end.",
	activeRecall: {
		scenario: "A synthetic scenario.",
		question: "What comes next?",
		answer: "The end node.",
		reasoning: "The flow connects start to end.",
	},
	certifications: ["ccdv-f"],
	domains: ["agents-and-workflows"],
	concepts: ["tool-use"],
	type: "flowchart",
	difficulty: "beginner",
	definition: "flowchart TD\n  A[Start] --> B[End]",
	sourceRefs: [source.id],
	keyTakeaways: ["Agents can call tools and continue after receiving a result."],
	commonMistakes: ["Ending the turn before returning the tool result."],
	relatedDiagrams: [],
};
const renderTest = process.env.LEARNING_DIAGRAM_RENDER === "1" ? it : it.skip;

const learningDiagramContracts = [
	{
		id: "ccdv-f-agent-runtime-choices",
		objectives: ["1.2"],
		notePath: "ccdv-f/01-agents-and-workflows/agent-sdk-and-deployment-choices",
	},
	{
		id: "ccdv-f-trust-boundary-action-cycle",
		objectives: ["7.1", "7.2"],
		notePath: "ccdv-f/07-security-and-safety/security-and-safety-workshop",
	},
	{
		id: "ccdv-f-mcp-transports-authorization",
		objectives: ["8.2", "7.4"],
		notePath: "ccdv-f/08-tools-and-mcps/mcp-transport-and-authorization",
	},
] as const;

describe("learning diagram registry", () => {
	it.each(learningDiagramContracts)(
		"registers $id with its objective, note, sources, accessible alternative, and active recall",
		({ id, objectives, notePath }) => {
			const registeredDiagram = LEARNING_DIAGRAMS.find((item) => item.id === id);

			expect(registeredDiagram).toBeDefined();
			if (!registeredDiagram) return;

			expect(registeredDiagram.learningObjectives).toEqual(expect.arrayContaining([...objectives]));
			expect(registeredDiagram.notePath).toBe(notePath);
			expect(registeredDiagram.imageWidth).toBeGreaterThan(0);
			expect(registeredDiagram.imageHeight).toBeGreaterThan(0);
			expect(registeredDiagram.sourceRefs.length).toBeGreaterThan(0);
			expect(
				registeredDiagram.sourceRefs.every((sourceId) =>
					LEARNING_SOURCES.some((source) => source.id === sourceId),
				),
			).toBe(true);
			expect(registeredDiagram.textAlternative.trim().length).toBeGreaterThan(0);
			expect(registeredDiagram.activeRecall).toEqual(
				expect.objectContaining({
					scenario: expect.any(String),
					question: expect.any(String),
					answer: expect.any(String),
					reasoning: expect.any(String),
				}),
			);
		},
	);

	it("models runtime selection as a decision tree with explicit branches", () => {
		const runtimeDiagram = LEARNING_DIAGRAMS.find(
			(item) => item.id === "ccdv-f-agent-runtime-choices",
		);

		expect(runtimeDiagram?.definition).toContain(
			"¿El equipo debe implementar y controlar el bucle?",
		);
		expect(runtimeDiagram?.definition).toContain("Messages API + bucle propio");
		expect(runtimeDiagram?.definition).toContain("Claude Agent SDK + runtime del equipo");
		expect(runtimeDiagram?.definition).toContain("Managed Agents");
		expect(runtimeDiagram?.definition).toContain("restricciones de entorno y datos");
	});

	it("accepts complete metadata with a registered source", () => {
		expect(() => validateLearningDiagramRegistry([diagram], [source])).not.toThrow();
	});

	it("rejects duplicate diagram IDs", () => {
		expect(() =>
			validateLearningDiagramRegistry([diagram, { ...diagram, title: "Duplicate" }], [source]),
		).toThrow(/duplicate.*id/i);
	});

	it("rejects references to sources that are not registered", () => {
		expect(() => validateLearningDiagramRegistry([diagram], [])).toThrow(/missing source/i);
	});

	it("rejects diagrams without a certification mapping", () => {
		const unmappedDiagram = { ...diagram, certifications: [] } as unknown as LearningDiagram;
		expect(() => validateLearningDiagramRegistry([unmappedDiagram], [source])).toThrow(
			/certification/i,
		);
	});

	it("rejects a diagram without an active-recall answer", () => {
		const missingAnswer = {
			...diagram,
			activeRecall: { ...diagram.activeRecall, answer: " " },
		};
		expect(() => validateLearningDiagramRegistry([missingAnswer], [source])).toThrow(
			/active recall answer/i,
		);
	});

	it("rejects invalid intrinsic image dimensions", () => {
		const invalidDimensions = { ...diagram, imageWidth: 0, imageHeight: -1 };
		expect(() => validateLearningDiagramRegistry([invalidDimensions], [source])).toThrow(
			/image dimensions/i,
		);
	});

	it("rejects unknown certification IDs", () => {
		const unknownCertification = {
			...diagram,
			certifications: ["unknown-certification"],
		} as unknown as LearningDiagram;
		expect(() => validateLearningDiagramRegistry([unknownCertification], [source])).toThrow(
			/unknown certification/i,
		);
	});

	it("rejects references to diagrams that are not registered", () => {
		const missingRelatedDiagram = { ...diagram, relatedDiagrams: ["missing-diagram"] };
		expect(() => validateLearningDiagramRegistry([missingRelatedDiagram], [source])).toThrow(
			/missing related diagram/i,
		);
	});

	it("rejects incomplete accessible metadata", () => {
		expect(() =>
			validateLearningDiagramRegistry([{ ...diagram, description: " " }], [source]),
		).toThrow(/description/i);
	});
});

describe("learning diagram SVG generation", () => {
	it("rejects a declared type that differs from the Mermaid definition", async () => {
		const temporaryDirectory = await mkdtemp(join(tmpdir(), "learning-diagram-test-"));

		try {
			await expect(
				buildLearningDiagramSvgs({
					diagrams: [{ ...diagram, type: "sequence" }],
					sources: [source],
					outputDirectory: join(temporaryDirectory, "svg"),
				}),
			).rejects.toThrow(/declared type.*sequence.*flowchart/i);
		} finally {
			await rm(temporaryDirectory, { force: true, recursive: true });
		}
	});

	renderTest(
		"renders every registered definition safely and matches the versioned light and dark SVGs",
		async () => {
			await verifyLearningDiagramSvgs({
				diagrams: LEARNING_DIAGRAMS,
				sources: LEARNING_SOURCES,
				expectedDirectory: join(process.cwd(), "public/learning-diagrams"),
			});

			for (const registeredDiagram of LEARNING_DIAGRAMS) {
				for (const suffix of ["", "-dark"]) {
					const svg = await readFile(
						join(process.cwd(), "public/learning-diagrams", `${registeredDiagram.id}${suffix}.svg`),
						"utf8",
					);
					expect(svg).toMatch(/<svg[\s>]/i);
					const svgRoot = svg.match(/<svg\b[^>]*>/i)?.[0];
					expect(svgRoot).toMatch(/\bwidth="\d+(?:\.\d+)?"/);
					expect(svgRoot).toMatch(/\bheight="\d+(?:\.\d+)?"/);
					expect(svg).toContain("Recursive Variable");
					expect(svg).toContain("SIL OPEN FONT LICENSE Version 1.1");
					expect(svg).not.toMatch(/<script\b|\son[a-z][\w:-]*\s*=|javascript:/i);
				}
			}
		},
		120_000,
	);

	renderTest(
		"generates a static SVG for a valid synthetic Mermaid definition",
		async () => {
			const temporaryDirectory = await mkdtemp(join(tmpdir(), "learning-diagram-test-"));
			const outputDirectory = join(temporaryDirectory, "svg");

			try {
				await buildLearningDiagramSvgs({
					diagrams: [diagram],
					sources: [source],
					outputDirectory,
				});

				const svg = await readFile(join(outputDirectory, `${diagram.id}.svg`), "utf8");
				expect(svg).toMatch(/<svg[\s>]/i);
				expect(svg).not.toMatch(/<script\b/i);
			} finally {
				await rm(temporaryDirectory, { force: true, recursive: true });
			}
		},
		30_000,
	);

	renderTest(
		"sanitizes hostile markup from a Mermaid label",
		async () => {
			const temporaryDirectory = await mkdtemp(join(tmpdir(), "learning-diagram-test-"));
			const hostileDiagram: LearningDiagram = {
				...diagram,
				id: "synthetic-hostile-label",
				definition: 'flowchart TD\n  A["<script>alert(1)</script><img src=x onerror=alert(1)>"]',
			};

			try {
				await buildLearningDiagramSvgs({
					diagrams: [hostileDiagram],
					sources: [source],
					outputDirectory: join(temporaryDirectory, "svg"),
				});

				const svg = await readFile(
					join(temporaryDirectory, "svg", "synthetic-hostile-label.svg"),
					"utf8",
				);
				expect(svg).not.toMatch(/<script(?:\s|>)/i);
				expect(svg).not.toMatch(/\son[a-z]+\s*=/i);
				expect(svg).not.toMatch(/(?:href|xlink:href)\s*=\s*["']\s*javascript:/i);
			} finally {
				await rm(temporaryDirectory, { force: true, recursive: true });
			}
		},
		30_000,
	);

	renderTest(
		"renders C4 diagrams supported by the pinned Mermaid CLI",
		async () => {
			const temporaryDirectory = await mkdtemp(join(tmpdir(), "learning-diagram-test-"));
			const c4Diagram = {
				...diagram,
				id: "synthetic-c4",
				type: "c4",
				definition:
					'C4Context\nPerson(student, "Student", "Learner")\nSystem(lab, "Practice Lab", "Study platform")\nRel(student, lab, "studies")',
			} as unknown as LearningDiagram;

			try {
				await buildLearningDiagramSvgs({
					diagrams: [c4Diagram],
					sources: [source],
					outputDirectory: join(temporaryDirectory, "svg"),
				});

				const svg = await readFile(join(temporaryDirectory, "svg", "synthetic-c4.svg"), "utf8");
				expect(svg).toMatch(/<svg[\s>]/i);
			} finally {
				await rm(temporaryDirectory, { force: true, recursive: true });
			}
		},
		30_000,
	);

	renderTest(
		"rejects invalid Mermaid syntax instead of producing an SVG",
		async () => {
			const temporaryDirectory = await mkdtemp(join(tmpdir(), "learning-diagram-test-"));
			const invalidDiagram: LearningDiagram = {
				...diagram,
				id: "synthetic-invalid-flow",
				definition: "flowchart TD\n  A -->",
			};

			try {
				await expect(
					buildLearningDiagramSvgs({
						diagrams: [invalidDiagram],
						sources: [source],
						outputDirectory: join(temporaryDirectory, "svg"),
					}),
				).rejects.toThrow(/synthetic-invalid-flow/i);
			} finally {
				await rm(temporaryDirectory, { force: true, recursive: true });
			}
		},
		30_000,
	);
});
