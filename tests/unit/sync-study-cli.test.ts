import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";

const scriptPath = fileURLToPath(new URL("../../scripts/sync-study.mjs", import.meta.url));
const tempDirectories: string[] = [];

afterEach(() => {
	for (const directory of tempDirectories.splice(0)) {
		rmSync(directory, { recursive: true, force: true });
	}
});

describe("study sync CLI", () => {
	it("preserves the published guide when the vault lacks its exact source file", () => {
		const projectRoot = mkdtempSync(join(tmpdir(), "sync-study-"));
		tempDirectories.push(projectRoot);

		const source = join(projectRoot, "vault");
		const guidePath = join(projectRoot, "public/study/ccdv-f/ccdv-f-exam-guide.pdf");
		mkdirSync(source, { recursive: true });
		mkdirSync(join(projectRoot, "public/study/ccdv-f"), { recursive: true });
		writeFileSync(guidePath, "existing guide");

		const result = spawnSync(process.execPath, [scriptPath], {
			cwd: projectRoot,
			encoding: "utf8",
			env: { ...process.env, STUDY_SOURCE: source },
		});

		expect(result.status).not.toBe(0);
		expect(readFileSync(guidePath, "utf8")).toBe("existing guide");
	});

	it("copies the exact source guide during a successful sync", () => {
		const projectRoot = mkdtempSync(join(tmpdir(), "sync-study-"));
		tempDirectories.push(projectRoot);

		const source = join(projectRoot, "vault");
		const guidePath = join(projectRoot, "public/study/ccdv-f/ccdv-f-exam-guide.pdf");
		mkdirSync(source, { recursive: true });
		mkdirSync(join(projectRoot, "public/study/ccdv-f"), { recursive: true });
		writeFileSync(guidePath, "existing guide");
		writeFileSync(
			join(
				source,
				"instructor_6nizmqk8tpzpfjvt6qmmav7rh_public_1783542875_Claude+Certified+Developer+–+Foundations+Exam+Guide.pdf",
			),
			"replacement guide",
		);

		const result = spawnSync(process.execPath, [scriptPath], {
			cwd: projectRoot,
			encoding: "utf8",
			env: { ...process.env, STUDY_SOURCE: source },
		});

		expect(result.status).toBe(0);
		expect(readFileSync(guidePath, "utf8")).toBe("replacement guide");
	});
});
