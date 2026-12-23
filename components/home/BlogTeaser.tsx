import Link from "next/link";
import { SplitWords } from "@/components/shared/SplitWords";
import { blogPosts } from "@/lib/blog-posts";

/* four guides that answer what patients ask first: cost, choice and what to expect */
const featured = [
  "dental-clinic-domlur-mg-road-bangalore",
  "dental-implant-cost-bangalore",
  "is-teeth-alignment-expensive-bangalore",
  "is-root-canal-painful",
];

export function BlogTeaser() {
  const posts = featured.map((slug) => blogPosts.find((p) => p.slug === slug)).filter((p) => p !== undefined);
  return (
    <section className="section" id="blog" aria-labelledby="blog-h">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">FROM OUR BLOG</span>
          <h2 id="blog-h" className="split h2" data-reveal=""><SplitWords>Dental health <span className="em">guides.</span></SplitWords></h2>
        </div>
        <ul className="blog-grid four">
          {posts.map((post) => (
            <li data-reveal="" key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className="cat">{post.category}</span>
                <h3>{post.title}</h3>
                <span className="go">Read the article <span aria-hidden="true">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="more-link" data-reveal=""><Link className="link" href="/blog">See all articles →</Link></p>
      </div>
    </section>
  );
}
