import { getStore } from "@netlify/blobs";
export default async (req) => {
  try {
    const store = getStore("creatrix");
    let n = Number(await store.get("views", { type: "json" })) || 0;
    if (req.method === "POST") { n += 1; await store.setJSON("views", n); }
    return Response.json({ views: n });
  } catch (e) {
    return Response.json({ views: 0 });
  }
};
export const config = { path: "/api/views" };
