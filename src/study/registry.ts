import { config as ccaoFConfig } from "../certifications/ccao-f/config";
import { config as ccarFConfig } from "../certifications/ccar-f/config";
import { config as ccarPConfig } from "../certifications/ccar-p/config";
import { config as ccdvFConfig } from "../certifications/ccdv-f/config";
import { config as ccdvPConfig } from "../certifications/ccdv-p/config";
import type { CertificationConfig } from "../lib/quiz-types";

interface StudySourceLink {
	label: string;
	path: string;
}

interface OfficialWeightSet {
	guideLabel: string;
	currentThrough?: string;
	effectiveDate?: string;
	note: string;
	weights: Record<string, number>;
	source: StudySourceLink;
}

interface OfficialWeightRevision extends OfficialWeightSet {
	effectiveDate: string;
}

interface OfficialWeightInfo extends OfficialWeightSet {
	revision?: OfficialWeightRevision;
}

export interface StudyCert {
	slug: string;
	title: string;
	subtitle: string;
	description: string;
	certification: CertificationConfig;
	quizPath: string;
	officialWeights?: OfficialWeightInfo;
	examGuide?: { label: string; url: string };
	/** The guide used to organize existing notes, when it differs from the current exam. */
	legacyStudyGuide?: string;
	learningResources?: StudySourceLink;
	examDecisionGuide?: StudySourceLink;
}

export const studyCerts: StudyCert[] = [
	{
		slug: "ccdv-f",
		title: "Claude Developer Foundations",
		subtitle: "CCDV-F",
		description:
			"Personal study notes for the Anthropic Claude Certified Developer Foundations exam, organised by exam domain.",
		certification: ccdvFConfig,
		quizPath: "certifications/ccdv-f",
		legacyStudyGuide: "July 2026",
		examGuide: {
			label: "December 2026 exam guide (PDF)",
			url: "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946771/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf",
		},
		learningResources: {
			label: "Learning resources",
			path: "study/ccdv-f/learning-resources",
		},
		examDecisionGuide: {
			label: "Exam decision guide",
			path: "study/ccdv-f/exam-decision-guide",
		},
	},
	{
		slug: "ccdv-p",
		title: ccdvPConfig.title,
		subtitle: ccdvPConfig.subtitle,
		description:
			"Original study notes for the Claude Certified Developer Professional exam, organized by official domain.",
		certification: ccdvPConfig,
		quizPath: "certifications/ccdv-p",
		learningResources: {
			label: "Source register",
			path: "study/ccdv-p/source-register",
		},
	},
	{
		slug: "ccao-f",
		title: ccaoFConfig.title,
		subtitle: ccaoFConfig.subtitle,
		description:
			"Original study notes for the Claude Certified Associate Foundations exam, organized by legacy practice domain.",
		certification: ccaoFConfig,
		quizPath: "certifications/ccao-f",
		legacyStudyGuide: "November 2026",
		examGuide: {
			label: "December 2026 exam guide (PDF)",
			url: "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf",
		},
		learningResources: {
			label: "Source register",
			path: "study/ccao-f/source-register",
		},
	},
	{
		slug: "ccar-f",
		title: ccarFConfig.title,
		subtitle: ccarFConfig.subtitle,
		description:
			"Independent personal study notes for the Claude Certified Architect Foundations exam. These materials are not Anthropic-authored or endorsed.",
		certification: ccarFConfig,
		quizPath: "certifications/ccar-f",
		learningResources: {
			label: "Source register",
			path: "study/ccar-f/source-register",
		},
		officialWeights: {
			guideLabel: "Official CCAR-F exam-guide weights · Version 1.1, effective November 2026",
			note: "These are official blueprint weights. The local Practice Lab question mix is derived from its question bank and is not an official exam allocation.",
			weights: { D1: 27, D2: 18, D3: 20, D4: 20, D5: 15 },
			source: {
				label: "CCAR-F source register",
				path: "study/ccar-f/source-register",
			},
		},
	},
	{
		slug: "ccar-p",
		title: ccarPConfig.title,
		subtitle: ccarPConfig.subtitle,
		description:
			"Independent personal study notes for the Claude Certified Architect Professional exam. These materials are not Anthropic-authored or endorsed.",
		certification: ccarPConfig,
		quizPath: "certifications/ccar-p",
		learningResources: {
			label: "Source register",
			path: "study/ccar-p/source-register",
		},
		officialWeights: {
			guideLabel: "Official CCAR-P exam-guide weights · Version 1.1, effective November 2026",
			currentThrough: "2026-12-06",
			note: "These are the November guide's official blueprint weights for exams through December 6, 2026. The local Practice Lab question mix is derived from its question bank and is not an official exam allocation.",
			weights: { D1: 17, D2: 13, D3: 19, D4: 16, D5: 14, D6: 14, D7: 7 },
			source: {
				label: "CCAR-P source register",
				path: "study/ccar-p/source-register",
			},
			revision: {
				effectiveDate: "2026-12-07",
				guideLabel: "Revised CCAR-P Version 1.1 exam guide",
				note: "The revised guide changes domain weights and objective headings.",
				weights: { D1: 18, D2: 13, D3: 21, D4: 17, D5: 16, D6: 7, D7: 8 },
				source: {
					label: "CCAR-P source register — revised guide record",
					path: "study/ccar-p/source-register",
				},
			},
		},
	},
];

export function getStudyCert(slug: string): StudyCert | undefined {
	return studyCerts.find((cert) => cert.slug === slug);
}

/** Resolve the primary and upcoming guides for the UTC date used to render the study page. */
export function getStudyWeightSets(
	cert: Pick<StudyCert, "officialWeights">,
	date = new Date(),
): { active?: OfficialWeightSet; upcoming?: OfficialWeightRevision } {
	const original = cert.officialWeights;
	const revision = original?.revision;
	if (revision && date.toISOString().slice(0, 10) >= revision.effectiveDate) {
		return { active: revision };
	}
	return { active: original, upcoming: revision };
}

/** Return study-only domain weights without changing the certification quiz configuration. */
export function getStudyDomains(
	cert: StudyCert,
	activeWeights = getStudyWeightSets(cert).active,
): CertificationConfig["domains"] {
	const weightOverrides = activeWeights?.weights;
	if (!weightOverrides) return cert.certification.domains;

	const domains: CertificationConfig["domains"] = {};
	for (const [id, domain] of Object.entries(cert.certification.domains)) {
		domains[id] = { ...domain, weight: weightOverrides[id] ?? domain.weight };
	}
	return domains;
}
