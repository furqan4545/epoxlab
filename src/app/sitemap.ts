import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/company";

const PATHS = ["", "/about", "/contact", "/legal/terms", "/legal/privacy", "/legal/refunds"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: `${COMPANY.url}${path}`,
    lastModified: new Date("2026-10-19"),
    changeFrequency: path === "" ? "monthly" : "yearly",
    priority: path === "" ? 1 : 0.6,
  }));
}
