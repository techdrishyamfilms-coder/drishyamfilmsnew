import { useEffect, useRef, useState } from "react";
import { posts } from "../../data/blogData";
import InternalLink from "../../components/InternalLink";
import { JournalArrow as Arrow } from "../../components/JournalContent";

export default function ArticlePage({ post, onNavigate }) {
  const latestPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  const [shareStatus, setShareStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const articleRef = useRef(null);
  useEffect(() => {
    const update = () => {
      const article = articleRef.current;
      if (!article) return;
      const box = article.getBoundingClientRect();
      setProgress(
        Math.min(
          100,
          Math.max(0, ((window.innerHeight - box.top) / box.height) * 100),
        ),
      );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("Story link copied.");
    } catch {
      setShareStatus(
        "Copy the page address from your browser to share this story.",
      );
    }
  };
  return (
    <div className="journal-page j-detail">
      <div
        className="j-reading-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <header className="j-article-header j-wrap">
        <h1>{post.title}</h1>
        <p className="j-standfirst">{post.intro}</p>
      </header>
      <figure className="j-article-figure j-wrap">
        <div className="j-article-image">
          <img src={post.image} alt={post.alt} loading="lazy" />
        </div>
        <figcaption>
          <span>THE DRISHYAM JOURNAL</span>
          <span>{post.category}</span>
        </figcaption>
      </figure>
      <div className="j-article-layout j-wrap">
        <aside className="j-contents">
          <section className="j-latest" aria-labelledby="latest-posts-title">
            <h2 id="latest-posts-title" className="j-eyebrow">Latest from the Journal</h2>
            <ul>
              {latestPosts.map((item) => (
                <li key={item.slug}>
                  <InternalLink to={`/blog/${item.slug}`} onNavigate={onNavigate}>
                    <img src={item.image} alt="" loading="lazy" width="64" height="52" />
                    <span>{item.title}</span>
                  </InternalLink>
                </li>
              ))}
            </ul>
          </section>
          <div className="j-share">
            <p className="j-eyebrow">Share this article</p>
            <button type="button" onClick={copyLink}>
              Copy story link <Arrow />
            </button>
            <a
              href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(window.location.href)}`}
            >
              Share by email <Arrow />
            </a>
            <p role="status">{shareStatus}</p>
          </div>
        </aside>
        <article
          ref={articleRef}
          id="journal-article"
          className="j-article-body"
        >
          {post.sections.map(([title, ...paragraphs], index) => (
            <section id={`chapter-${index + 1}`} key={title}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {index === 1 && (
                <blockquote>
                  <span aria-hidden="true">“</span>
                  {post.quote}
                  <cite>A NOTE ON THE CRAFT</cite>
                </blockquote>
              )}
            </section>
          ))}
          <div className="j-author-box">
            <span className="j-author-mark">DF</span>
            <div>
              <p className="j-eyebrow">THE DRISHYAM JOURNAL</p>
              <p>
                Articles on writing, production, editing and sound.
              </p>
              <InternalLink to="/blog" onNavigate={onNavigate}>
                More from the journal <Arrow />
              </InternalLink>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
