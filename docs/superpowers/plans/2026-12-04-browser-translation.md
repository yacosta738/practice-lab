# Browser translation in Practice Lab

## Decision

Use Chrome's on-device Translator as a progressive enhancement. Do not select by user-agent,
upload content to an API, duplicate the question bank, or change the minimum browser versions.
Start with English and Spanish. Question banks are currently English; a Markdown note can
declare its source language in frontmatter and defaults to English.

## Implementation plan

1. Introduce a browser adapter that checks the actual pair with `availability()`. Make
   downloadable packs available only on an explicit click, expose progress, and test that
   missing or rejected capabilities leave original content available.
2. Mount one reusable translation control on the current quiz question and on study notes.
   In quizzes, translate presentation text only: question, choices and explanations that
   are already visible. Keep option IDs, order and scoring untouched. Cancel work when the
   current question changes; never apply stale text to a new question.
3. Translate rendered note text in chunks, preserving Markdown structure, link destinations,
   headings and code blocks. Restore original text on request. Render translator output as
   plain DOM text, not HTML. Keep canonical content, search and learning storage unchanged.
4. Verify unavailable, downloadable, successful, failed and cancelled translation with
   Playwright stubs across the supported engines. Run the existing quiz, storage, and
   accessibility suites. Smoke-test a real Chrome installation separately, if the model
   is available on the test device.

## API shortlist

- [Translator and Language Detector](https://developer.chrome.com/docs/ai/translate-on-device):
  Translator is the correct choice for a known source and target. Language Detector is useful
  later for pasted or imported notes without language metadata, not for individual answer options.
- [Summarizer](https://developer.chrome.com/docs/ai/summarizer-api): optional study-note digests,
  clearly labeled and separated from the original, after verifying the device can run Gemini Nano.
- [Prompt and writing assistance](https://developer.chrome.com/docs/ai/built-in-apis): potential
  for experimental study aids, not for rewriting scored questions or official guidance.
- [Web Speech API](https://webaudio.github.io/web-speech-api/): speech synthesis could read
  questions aloud. Recognition could serve a future spoken-answer mode, but is a separate API.
  Do not enable the microphone or change permissions for this feature.
