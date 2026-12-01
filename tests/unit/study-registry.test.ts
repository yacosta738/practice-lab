import { describe, expect, it } from "vitest";
import { getStudyCert, getStudyDomains, getStudyWeightSets } from "../../src/study/registry";

describe("study certification registry", () => {
	for (const slug of ["ccao-f", "ccdv-p"]) {
		it(`registers ${slug} with its existing certification quiz`, () => {
			const studyCert = getStudyCert(slug);
			if (!studyCert) throw new Error(`Expected study library for ${slug}.`);

			expect(studyCert.certification.slug).toBe(slug);
			expect(studyCert.quizPath).toBe(`certifications/${slug}`);
		});
	}

	it.each([
		["2026-12-06T23:59:59.999Z", [17, 13, 19, 16, 14, 14, 7], "2026-12-07"],
		["2026-12-07T00:00:00.000Z", [18, 13, 21, 17, 16, 7, 8], undefined],
	] as const)("uses the effective CCAR-P weights at %s", (date, expected, upcomingDate) => {
		const cert = getStudyCert("ccar-p");
		if (!cert) throw new Error("Expected study library for CCAR-P.");
		const quizDomains = structuredClone(cert.certification.domains);

		const { active, upcoming } = getStudyWeightSets(cert, new Date(date));
		expect(Object.values(active?.weights ?? {})).toEqual(expected);
		expect(upcoming?.effectiveDate).toBe(upcomingDate);
		expect(Object.values(getStudyDomains(cert, active)).map((domain) => domain.weight)).toEqual(
			expected,
		);
		expect(cert.certification.domains).toEqual(quizDomains);
	});
});
