# StudyAI Class 10 — Version 3

This is a real AI-connected prototype. It has:
- subject + chapter selection
- multiple image uploads
- PDF upload
- AI generation for notes, Q&A, MCQs, revision, tests and explanations
- API key kept on the server, not in the browser

## Important
Do NOT put your OpenAI API key in `public/index.html`.
Keep it in the server environment variable `OPENAI_API_KEY`.

## Run
1. Install Node.js 20+ on a computer/cloud development environment.
2. Open this folder in a terminal.
3. Run:
   npm install
4. Set your API key as an environment variable.
5. Run:
   npm start
6. Open http://localhost:3000

## Phone-only reality
The code is ready, but a public website still needs a server/cloud host. You can upload this project to a cloud coding host from a phone, then add the API key as a secret/environment variable there. Never share the secret publicly.

## Next upgrades
- OCR/text extraction for scanned PDFs
- chapter/syllabus library
- login and saved chapters
- streaming AI answers
- export to PDF
- teacher presentation/demo mode
- rate limits and file validation
