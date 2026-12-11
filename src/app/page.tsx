import TeamSection from "@/components/TeamSection";

export default function Home() {
  return (
    <main className="site-shell">
      <div className="page-frame">
        <header className="site-header">
          <div className="header-brand">
            <a href="/" className="brand-mark" aria-label="Sundial Labs home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo/sundial-mark.png" alt="Sundial Labs" />
            </a>

            <a href="#projects" className="projects-nav">
              PROJECTS
            </a>
          </div>

          <nav className="header-navigation" aria-label="Main navigation">
            <a href="#team">TEAM</a>
            <a href="#about">ABOUT</a>
            <a href="mailto:hello@sundiallabs.com">
              LET&apos;S TALK <span className="nav-chevron">↘</span>
            </a>

            <button className="menu-button" aria-label="Menu" type="button">
              <span />
              <span />
            </button>
          </nav>
        </header>

        <section className="intro-copy" id="about">
          <div className="intro-brand">
            SUNDIAL LABS<span>®</span>
          </div>

          <div className="intro-column">
            <p>
              FOR A NEW GENERATION OF
              <br />
              CREATIVE THINKING.
              <br />
              DESIGN-LED TECHNOLOGY.
            </p>
          </div>

          <div className="intro-column">
            <p>
              FOR THE ADVANCEMENT OF
              <br />
              IDEAS, PRODUCTS AND
              <br />
              DIGITAL EXPERIENCES.
            </p>
          </div>
        </section>

        <aside className="vertical-label">
          <span>CREATIVE TECHNOLOGY</span>
          <span>INNOVATION</span>
        </aside>

        <section className="hero" id="projects">
          <h1 className="hero-title">
            <span className="title-line">sundial</span>
            <span className="title-line">labs.</span>
          </h1>

          <div className="red-panel" />

          <div className="hero-subject">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-placeholder.png"
              alt="Editorial group portrait representing creative technology"
            />
          </div>

          <div className="project-motto">
            <span>We turn ideas</span>
            <span>into impact.</span>
          </div>

          <a
            href="#team"
            className="hero-arrow"
            aria-label="Meet the Sundial Labs team"
          >
            <span>↗</span>
          </a>
        </section>
      </div>

      <TeamSection />
    </main>
  );
}