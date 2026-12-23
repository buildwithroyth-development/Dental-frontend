import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/shared/Crumbs";
import { CtaBand } from "@/components/shared/CtaBand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageMotion } from "@/components/shared/PageMotion";
import { SplitWords } from "@/components/shared/SplitWords";
import { SectionBody, sectionHeading } from "@/components/treatment/SectionBody";
import { blogPosts, findPost } from "@/lib/blog-posts";
import { absolute } from "@/lib/seo";
import { site } from "@/lib/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/* every slug is prerendered from the list below */
export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) return {};
  return { title: `${post.title} | Dr. Bobby Thomas Dental, Bengaluru`, description: post.meta, keywords: [post.keyword] };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = findPost(slug);
  if (!post) notFound();
  const index = blogPosts.indexOf(post);
  const same = blogPosts.filter((p) => p !== post && p.category === post.category);
  const more = blogPosts.filter((p) => p !== post && p.category !== post.category);
  const related = [...new Set([...same, ...more.slice(index % Math.max(more.length, 1)), ...more])].slice(0, 3);
  /* ids carry the post, because a page left behind can stay in the document */
  const sections = post.sections.map((section, i) => ({ id: `${slug}-${i}`, section }));

  return (
    <main id="main" className="blog-post">
      <section className="tp-hero">
        <div className="wrap">
          <Crumbs trail={[["Blog", "/blog"]]} current={post.title} />
          <span className="eyebrow rise">{post.category}</span>
          <h1 className="split"><SplitWords>{post.title}</SplitWords></h1>
          <p className="bp-meta rise" style={delay(100)}>{post.minutes} min read</p>
          {post.intro.map((text, i) => <p className="lead rise" style={delay(150 + i * 40)} key={text}>{text}</p>)}
        </div>
      </section>

      <div className="wrap tp-body">
        <div className="tp-main">
          {sections.map(({ id, section }) => (
            <section className="tp-sec" id={id} key={id}>
              <h2 className="split" data-reveal=""><SplitWords>{sectionHeading(section)}</SplitWords></h2>
              <SectionBody section={section} />
            </section>
          ))}
          {post.cta && <p className="bp-cta" data-reveal="">{post.cta}</p>}
          <div className="actions" data-reveal="">
            <Link className="btn" href="/contact">Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
            <a className="btn btn-ghost" href={site.phoneHref}>Call {site.phone}</a>
          </div>
          {post.note && <p className="disclaimer" data-reveal="">{post.note}</p>}
        </div>
      </div>

      <section className="rel">
        <div className="wrap">
          <h2 className="split" data-reveal=""><SplitWords>More from our blog</SplitWords></h2>
          <ul className="blog-grid">
            {related.map((r) => (
              <li data-reveal="" key={r.slug}>
                <Link href={`/blog/${r.slug}`}>
                  <span className="cat">{r.category}</span>
                  <h3>{r.title}</h3>
                  <span className="go">Read the article <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <PageMotion title="Blog" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.meta,
          author: { "@type": "Organization", name: site.name },
          publisher: { "@type": "Organization", name: site.name },
          mainEntityOfPage: absolute(`/blog/${slug}`),
        }}
      />
    </main>
  );
}
