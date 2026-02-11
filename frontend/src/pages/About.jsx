import profileImg from '../assets/react.svg'; // placeholder, replace with actual asset if available

export default function About() {
  return (
    <main className="page about-page">
      <section className="about-hero">
        <div>
          <p className="eyebrow">About BlogSpace</p>
          <h1>Stories that connect technologists, creators, and dreamers.</h1>
          <p>
            BlogSpace began as a weekend experiment and has grown into a thriving community for engineers,
            makers, and writers who want to share knowledge without gatekeepers. We keep the experience
            focused on thoughtful writing, delightful reading, and meaningful connections.
          </p>
        </div>
        <div className="about-card">
          <img src={profileImg} alt="Founder" />
          <h3>A.Narahari and team
          </h3>
          <p>Founder & Editor</p>
          <p className="muted">
            “I wanted a place where long-form writing and accessible tech could sit at the same table.
            BlogSpace is my love letter to curious minds.”
          </p>
        </div>
      </section>

      <section className="about-grid">
        <article>
          <h3>What drives us</h3>
          <p>
            We believe independent publishing should feel modern yet intimate. Every feature we ship—draft
            collaboration, follow mechanics, curated feed—exists to help writers reach the readers who care.
          </p>
        </article>
        <article>
          <h3>What you can expect</h3>
          <ul>
            <li>Weekly community highlights featuring emerging voices</li>
            <li>Practical guides on writing, creative flow, and publishing</li>
            <li>Spotlights on technologists solving real-world problems</li>
          </ul>
        </article>
        <article>
          <h3>Join the team</h3>
          <p>
            We’re actively looking for contributors, editors, and developers who care about empowering
            writers. Reach out via the contact page if you’d like to collaborate.
          </p>
        </article>
      </section>
    </main>
  );
}
