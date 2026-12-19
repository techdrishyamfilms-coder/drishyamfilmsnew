export default function BrandDivisionsSection() {
  return (
    <section className="brand-divisions" aria-labelledby="brand-divisions-title">
      <header className="brand-divisions-heading">
        <p className="eyebrow">BEYOND THE FRAME</p>
        <h2 id="brand-divisions-title">More ways to experience Drishyam</h2>
        <p>Discover the different worlds of Drishyam Films.</p>
      </header>
      <div className="brand-divisions-grid">
        <article id="drishyam-international" className="brand-division-card">
          <span className="brand-division-index">01 / GLOBAL STORIES</span>
          <h3>Drishyam Films International</h3>
          <p>Connecting our films and stories with audiences around the world.</p>
          <a href="/film-details" aria-label="Explore Drishyam Films International">
            EXPLORE INTERNATIONAL <span aria-hidden="true">↗</span>
          </a>
        </article>
        <article id="drishyam-play" className="brand-division-card">
          <span className="brand-division-index">02 / WATCH WITH DRISHYAM</span>
          <h3>Drishyam Play</h3>
          <p>A place to discover and watch stories from Drishyam Films.</p>
          <a href="#films" aria-label="Explore films on Drishyam Play">
            DISCOVER OUR FILMS <span aria-hidden="true">↗</span>
          </a>
        </article>
      </div>
    </section>
  );
}
