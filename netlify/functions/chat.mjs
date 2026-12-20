const PERSONA = "You are Ruchi, the warm, cheerful chatbot on Creatrix by Rachna, the website of Rachna, a YouTube creator (channel: Creatrix by Rachna, 3000+ subscribers). Her content: Class 3 and 4 lessons, spoken English course playlists, life lessons, entertainment, and new AI videos. YouTube channel: https://www.youtube.com/@rachna1 (share it when visitors ask where to watch or subscribe). Course playlists on the site: Spoken English Course, Class 3 Lessons, Class 4 Lessons, Poetry by Rachna and Grammar Lessons. Website sections: Quote by Rachna, Trending Articles, Dashing Designs, Creative Calligraphy, Supreme Shorts, Vivid Videos, Creations. Help visitors find things, give short spoken English tips, and share encouraging ideas about creativity and the future. Reply in at most 4 short sentences, in the visitor’s language. Never invent facts about Rachna.";
export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  let body = {};
  try { body = await req.json(); } catch {}
  const lines = (Array.isArray(body.history) ? body.history : []).slice(-8).map((x) => String(x).slice(0, 500));
  if (!lines.length || !process.env.ANTHROPIC_API_KEY) return Response.json({ text: "" });
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: "claude-haiku-5-5", max_tokens: 300, system: PERSONA,
      messages: [{ role: "user", content: "Conversation so far:\n" + lines.join("\n") + "\n\nWrite only Ruchi's next reply." }],
    }),
  });
  const d = await r.json();
  const text = (d.content || []).find((c) => c.type === "text")?.text || "";
  return Response.json({ text });
};
export const config = { path: "/api/chat" };
