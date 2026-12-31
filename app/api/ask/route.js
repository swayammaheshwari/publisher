// The AI answer for the "Ask anything" box. Connect your AI service here: read the question
// with `await request.json()` and return { answer: 'Markdown', sources: [{ title, url }] }.
// Keep its key in an environment variable, never in this file.
// Until then there is no answer, and the box shows the matching pages instead.
export async function POST() {
  return Response.json({ answer: null });
}
