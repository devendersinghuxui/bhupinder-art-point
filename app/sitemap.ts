import type { MetadataRoute } from "next";
import { services } from "@/lib/site";

const base = "https://bhupinderartpoint.in"; // DUMMY domain: change when the real one is live

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/work", "/govt-tenders", "/events-sports", "/about", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() })),
    ...services.map((s) => ({ url: `${base}/services/${s.slug}`, lastModified: new Date() })),
  ];
}
