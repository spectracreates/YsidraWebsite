import { site } from "@/lib/content";
export default function robots() {
  return { rules: [{ userAgent: "*", allow: "/", disallow: "/concepts/" }], sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
