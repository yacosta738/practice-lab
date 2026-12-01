import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { writeCpqSnapshot } from "../../scripts/lib/cpq-snapshot.mjs";

const tempDirectories: string[] = [];

function createTempDirectory() {
	const directory = mkdtempSync(join(tmpdir(), "cpq-snapshot-test-"));
	tempDirectories.push(directory);
	return directory;
}

afterEach(() => {
	for (const directory of tempDirectories.splice(0)) {
		rmSync(directory, { recursive: true, force: true });
	}
});

describe("writeCpqSnapshot", () => {
	it("rejects an invalid catalog before creating the snapshot directory", () => {
		const root = createTempDirectory();
		const output = join(root, "nested", "cpq-raw-snapshot.json");
		const snapshot = {
			banks: {
				ccaof: { code: "CCAO-F" },
				ccdvf: { code: "CCDV-F" },
				ccarp: { code: "CCAR-P" },
				ccarf: { code: `CCAR-F${String.fromCharCode(10)}*/` },
			},
		};

		expect(() => writeCpqSnapshot(output, snapshot)).toThrow(/catalog|code/i);
		expect(existsSync(join(root, "nested"))).toBe(false);
	});

	it("writes a complete supported snapshot", () => {
		const root = createTempDirectory();
		const output = join(root, "nested", "cpq-raw-snapshot.json");
		const snapshot = {
			version: 1,
			banks: {
				ccaof: { code: "CCAO-F" },
				ccdvf: { code: "CCDV-F" },
				ccarp: { code: "CCAR-P" },
				ccarf: { code: "CCAR-F" },
			},
		};

		writeCpqSnapshot(output, snapshot);
		expect(existsSync(output)).toBe(true);
		expect(JSON.parse(readFileSync(output, "utf-8"))).toEqual(snapshot);
	});
});
