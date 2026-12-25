import type { APIRoute } from "astro";
import { getCertificationList } from "../certifications";
import { base } from "../lib/base";

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
	if (!site) throw new Error("Astro site must be configured to generate llms.txt");

	const link = (path: string) => new URL(`${base}${path}`, site).href;
	const certifications = await getCertificationList();
	const document = [
		"# Practice Lab",
		"",
		"> Independent certification practice quizzes, timed mock exams, and domain-based study notes. Progress stays in your browser.",
		"",
		"## Learning resources",
		"",
		`- [Home](${link("")}): Overview of learning and practice tools.`,
		`- [Study library](${link("study/")}): Domain-based study notes.`,
		"",
		"## Certification preparation",
		"",
		...certifications.flatMap(({ slug, subtitle }) => [
			`- [${subtitle} practice quizzes](${link(`certifications/${slug}/`)})`,
			`- [${subtitle} study library](${link(`study/${slug}/`)})`,
		]),
		"",
	].join("\n");

	return new Response(document, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
