import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { validateSnapshotCatalog } from "./cpq-validate.mjs";

export function writeCpqSnapshot(outputPath, snapshot) {
	const validationErrors = validateSnapshotCatalog(snapshot);
	if (validationErrors.length > 0) {
		throw new Error(`Invalid CPQ snapshot catalog: ${validationErrors.join("; ")}`);
	}

	mkdirSync(dirname(outputPath), { recursive: true });
	writeFileSync(outputPath, JSON.stringify(snapshot, null, 2), "utf-8");
}
