import type { MetadataRoute } from "next";
import { absolute, siteUrl } from "@/lib/seo";
import { clinics, doctors, treatments } from "@/lib/site";
import { blogPosts } from "@/lib/blog-posts";
import { areas } from "@/lib/areas";
import { featuredTechnologies } from "@/lib/technology";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = [
    "/",
    "/treatments",
    ...treatments.map((t) => `/treatments/${t.id}`),
    "/about",
    "/doctors",
    ...doctors.map((d) => `/doctors/${d.id}`),
    "/clinics",
    ...clinics.map((c) => `/clinics/${c.id}`),
    "/technology",
    ...featuredTechnologies.map((t) => `/technology/${t.id}`),
    "/blog",
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    ...areas.map((a) => `/dentist-near/${a.id}`),
    "/gallery",
    "/tourism",
    "/careers",
    "/contact",
  ];
  return paths.map((path) => ({ url: absolute(path)! }));
}
