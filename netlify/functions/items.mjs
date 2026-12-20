import { getStore } from "@netlify/blobs";
const clip = (v, n) => String(v || "").slice(0, n);
export default async (req) => {
  const pw = (process.env.ADMIN_PASSWORD || "").trim();
  const admin = !!pw && (req.headers.get("x-admin") || "").trim() === pw;
  if (req.method === "POST") return admin ? Response.json({ ok: true }) : new Response("Wrong password", { status: 401 });
  let store, items = null;
  try {
    store = getStore("creatrix");
    items = await store.get("items", { type: "json" });
  } catch (e) {
    if (req.method === "GET") return Response.json({ items: null });
    return new Response("Storage error: " + e.message, { status: 500 });
  }
  if (req.method === "GET") return Response.json({ items });
  if (!admin) return new Response("Unauthorized", { status: 401 });
  items = items || [];
  if (req.method === "PUT") {
    const b = await req.json();
    const link = clip(b.link, 300), video = clip(b.video, 120);
    const it = {
      id: clip(b.id, 40), sec: clip(b.sec, 20), title: clip(b.title, 90), text: clip(b.text, 400),
      link: link.startsWith("https://") ? link : "",
      video: /^\/[\w.-]+\.mp4$/.test(video) ? video : "",
      ts: Number(b.ts) || Date.now(),
    };
    if (!it.id || !it.title) return new Response("Bad request", { status: 400 });
    const i = items.findIndex((x) => x.id === it.id);
    if (i >= 0) items[i] = it; else items.push(it);
  } else if (req.method === "DELETE") {
    const id = new URL(req.url).searchParams.get("id");
    items = items.filter((x) => x.id !== id);
  } else return new Response("Method not allowed", { status: 405 });
  await store.setJSON("items", items);
  return Response.json({ ok: true });
};
export const config = { path: "/api/items" };
