import teamImage from "../../assets/images/team/meet-our-team-banner.png";
import team from "../../data/teamData";

const ProfileArrow = () => (
  <svg className="team-profile-arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 18 18 6M9 6h9v9" />
  </svg>
);

const TeamHero = () => (
  <section className="about-hero meet-team-hero">
    <img
      className="about-hero-media"
      src={teamImage}
      alt="Indian film crew collaborating on a studio set"
      fetchPriority="high"
    />
    <div className="about-hero-shade" />
    <div className="about-hero-copy">
      <p>MEET OUR TEAM</p>
      <h1>
        The team at <br /> <em>Drishyam Films.</em>
      </h1>
      <span>
        Meet the people working across development, production and the studio.
      </span>
    </div>
  </section>
);

export function TeamDirectoryContent({ onNavigate }) {
  const openProfile = (member) =>
    onNavigate(`/team-detail?member=${member.slug}`);
  const renderGroup = (group, label) => (
    <section className="team-directory" key={group}>
      <div className="team-directory-heading">
        <p>{label}</p>
      </div>
      <div className="team-grid">
        {team
          .filter((member) => member.group === group)
          .map((member) => (
            <article className="team-flip-card" key={member.slug}>
              <button className="team-flip-inner" type="button" aria-label={`${member.name}, ${member.role}. Flip card to see a candid`} onClick={(event) => event.currentTarget.classList.toggle("is-flipped")}>
                <span className="team-flip-face team-flip-front">
                  <span className="team-card-image"><img src={member.image} alt={`${member.name}, ${member.role}`} loading="lazy" decoding="async" /></span>
                  <span className="team-card-meta"><span><span>{member.role}</span><strong>{member.name}</strong></span><i aria-hidden="true">FLIP</i></span>
                </span>
                <span className="team-flip-face team-flip-back">
                  <img src={member.candid} alt="Behind the scenes at Drishyam Films" loading="lazy" />
                  <span className="team-flip-back-copy"><small>BEHIND THE SCENES</small><strong>{member.name}</strong><span>{member.bio}</span><b onClick={(event) => { event.stopPropagation(); openProfile(member); }}>VIEW PROFILE <ProfileArrow /></b></span>
                </span>
              </button>
            </article>
          ))}
      </div>
    </section>
  );

  return (
    <>
      <section className="team-intro">

        <h2>
          Who you will <em>work with.</em>
        </h2>
        <p>
          Our team works with writers, directors and crews through each stage of a film. Read more about their roles below.
        </p>
      </section>
      {renderGroup("Leadership", "Creative leadership")}
      <section className="team-quote">
        <blockquote>
          Writing, production, post. <br /> <em>It takes a whole crew.</em>
        </blockquote>
      </section>
      {renderGroup("Studio", "The studio team")}
    </>
  );
}

export default function MeetOurTeamPage({ onNavigate }) {
  return (
    <div className="about-content-page team-page">
      <TeamHero />
      <TeamDirectoryContent onNavigate={onNavigate} />
    </div>
  );
}
