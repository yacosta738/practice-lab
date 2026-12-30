import { describe, expect, it } from "vitest";
import { displayQuestionId } from "../../src/lib/quiz-renderer";

// ---------------------------------------------------------------------------
// displayQuestionId
// ---------------------------------------------------------------------------

describe("displayQuestionId", () => {
	it("does not double the certification prefix on diagnostic IDs", () => {
		// The footer rendered "CCAR-P-CCAR-P-DIAG-011" because it prefixed
		// the subtitle unconditionally and diagnostic IDs already carry it.
		expect(displayQuestionId("CCAR-P", "CCAR-P-DIAG-011")).toBe("CCAR-P-DIAG-011");
	});

	it("prefixes bare IDs with the certification subtitle", () => {
		expect(displayQuestionId("CCDV-F", "D1-001")).toBe("CCDV-F-D1-001");
		expect(displayQuestionId("CCAR-P", "CPQ-ccarp-1.1")).toBe("CCAR-P-CPQ-ccarp-1.1");
		expect(displayQuestionId("CCAO-F", "claude-generated-7")).toBe("CCAO-F-claude-generated-7");
	});

	it("only treats a leading subtitle segment as already prefixed", () => {
		expect(displayQuestionId("CCAR-P", "XCCAR-P-DIAG-011")).toBe("CCAR-P-XCCAR-P-DIAG-011");
		expect(displayQuestionId("CCAR-P", "CCAR-PX-001")).toBe("CCAR-P-CCAR-PX-001");
	});
});
