import type { MetadataRoute } from "next";
import { HOUSES } from "@/lib/houses";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/houses", ...HOUSES.map((h) => `/houses/${h.slug}`), "/viewing", "/brand"].map((p) => ({ url: BASE + p }));
}
