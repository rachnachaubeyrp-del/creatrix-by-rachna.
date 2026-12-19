export default async (req) => {
  const u = new URL(req.url);
  if (u.pathname === "/robots.txt")
    return new Response(`User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ${u.origin}/sitemap.xml\n`, { headers: { "content-type": "text/plain" } });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${u.origin}/</loc></url></urlset>`, { headers: { "content-type": "application/xml" } });
};
export const config = { path: ["/robots.txt", "/sitemap.xml"] };
