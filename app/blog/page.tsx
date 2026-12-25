import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/shared/CtaBand";
import { PageHero } from "@/components/shared/PageHero";
import { PageMotion } from "@/components/shared/PageMotion";
import { blogPosts } from "@/lib/blog-posts";

export const metadata: Metadata = {
  title: "Dental Health Blog | Dr. Bobby Thomas Dental, Bengaluru",
  description:
    "Plain answers to the questions patients ask most: what affects dental costs, implants, root canals, braces and Invisalign, and how to choose a dentist in Bengaluru.",
};

export default function BlogPage() {
  return (
    <main id="main">
      <PageHero
        crumb="Blog"
        eyebrow="From our blog"
        title={<>Answers to the Questions <span className="em">Patients Ask Most.</span></>}
        leads={[
          "Clear, practical guides from our clinics in Domlur and Magrath Road: what treatments involve, what affects the cost and how to choose the right dentist.",
        ]}
      />
      <div className="wrap" style={{ paddingBottom: "var(--section)" }}>
        <ul className="blog-grid">
          {blogPosts.map((post) => (
            <li data-reveal="" key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className="cat">{post.category}</span>
                <h2>{post.title}</h2>
                <p>{post.meta}</p>
                <span className="meta">{post.minutes} min read</span>
                <span className="go">Read the article <span aria-hidden="true">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand />
      <PageMotion title="Blog" />
    </main>
  );
}
