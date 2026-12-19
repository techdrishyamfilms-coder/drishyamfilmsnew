import TicketButton from "../components/TicketButton";
import Arrow from "../components/Arrow";
import { posts, postUrl } from "../data/blogData";

export default function JournalSection({ navigate }) {
  // Temporarily hidden at the client's request; set to true to restore it.
  const JOURNAL_SECTION_VISIBLE = false;
  if (!JOURNAL_SECTION_VISIBLE) return null;

  return (
    <section id="journal" className="journal" aria-labelledby="journal-section-title">
      <div className="journal-heading">
        <div className="journal-title-block">
          <p className="eyebrow">STORIES, IDEAS &amp; PEOPLE</p>
          <h2 id="journal-section-title">
            Stories worth <em>sharing.</em>
          </h2>
        </div>
        <TicketButton
          type="button"
          className="contact-submit ticket-button"
          onClick={() => navigate("/blog")}
        >
          <span className="ticket-label">All Stories</span><Arrow />
        </TicketButton>
      </div>
      <div className="journal-grid">
        {posts.slice(0, 3).map((post) => (
          <article key={post.slug}>
            <div className="journal-poster">
              <img src={post.image} alt={post.alt} loading="lazy" decoding="async" />
            </div>
            <span>{post.category.toUpperCase()} / 2026</span>
            <h3>{post.title}</h3>
            <p className="journal-excerpt">{post.intro}</p>
            <a
              href={postUrl(post)}
              aria-label={`Read more: ${post.title}`}
              onClick={(event) => {
                event.preventDefault();
                navigate(postUrl(post));
              }}
            >
              READ MORE <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
