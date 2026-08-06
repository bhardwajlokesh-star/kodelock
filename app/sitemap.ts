import type { MetadataRoute } from "next";
import { posts } from "@/components/career/insightsData";
import { SITE_URL } from "@/lib/contact";

/** Static routes plus one entry per article, so new posts are indexed
 *  automatically as soon as they're added to the posts array. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/insights", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/career", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/refer-earn", priority: 0.6 },
  ].map((p) => ({
    url: `${SITE_URL}${p.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));

  const articles = posts.map((post) => ({
    url: `${SITE_URL}/insights/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...pages, ...articles];
}
