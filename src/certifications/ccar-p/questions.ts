// CCAR-P question bank — 58 from Cert Pro Quest + 35 original diagnostic questions
// Source (CPQ additions): Cert Pro Quest — practice bank by Matthew Purcell (not official exam content)
// The diagnostic questions are original Practice Lab content, not official Anthropic exam items.

import type { Question } from "../../lib/quiz-types";
import { questions as cpqQuestions } from "./cpq/questions";
import { diagnosticQuestions } from "./diagnostic-questions";

/**
 * Combined CCAR-P question bank: 58 CPQ + 35 original diagnostic = 93 total.
 * Diagnostic IDs are prefixed with "CCAR-P-DIAG-" to avoid ID collisions.
 */
export const questions: Question[] = [...cpqQuestions, ...diagnosticQuestions];
