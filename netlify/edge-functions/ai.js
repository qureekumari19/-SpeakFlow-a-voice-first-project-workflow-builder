// Proxies requests to the Claude API so the key stays on the server.
const json = (o, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  const key = Netlify.env.get("ANTHROPIC_API_KEY");
  if (!key) return json({ error: "Server is missing ANTHROPIC_API_KEY" }, 500);

  let prompt;
  try { ({ prompt } = await req.json()); } catch { return json({ error: "Bad request" }, 400); }
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 20000)
    return json({ error: "Invalid prompt" }, 400);

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({
      model: Netlify.env.get("ANTHROPIC_MODEL") || "claude-sonnet-5-5",
      max_tokens: 4096,
      system: "You are a project-planning engine. Respond with a single valid JSON object only: no prose, no markdown fences.",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!r.ok) return json({ error: `AI request failed (${r.status})` }, 502);

  const d = await r.json();
  const text = (d.content || []).filter((b) => b.type === "text").map((b) => b.text).join("");
  try {
    return json(JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)));
  } catch {
    return json({ error: "Model returned invalid JSON, please retry" }, 502);
  }
};

export const config = { path: "/api/ai" };
