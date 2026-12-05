import type { MetadataRoute } from "next";
import { PORTAL_META } from "@/data/bookmakers";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = PORTAL_META.fullUrl;
  const routes = [
    "",
    "/safer-gambling",
    "/mentions-legales",
    "/terms-and-conditions",
    "/privacy-policy",
    "/cookie-policy",
    "/about-us",
    "/contact-us",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
