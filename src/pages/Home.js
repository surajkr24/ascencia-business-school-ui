import "../styles/home.css";

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            Redefining <span>Business Education</span>
          </h1>
          <p>
            Empowering future global leaders through innovation,
            excellence, and real-world exposure.
          </p>
          <button className="primary-btn">Explore Programs</button>
        </div>

        <div className="hero-right">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
            alt="Students"
          />
        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="programs-section">
        <div className="container">
          <h2 className="section-title">Our Programs</h2>

          <div className="program-grid">
            <div className="program-card">
              <h3>MBA</h3>
              <p>
                Advanced leadership, strategy, and global business
                transformation programs.
              </p>
            </div>

            <div className="program-card highlight">
              <h3>Bachelor of Business</h3>
              <p>
                A strong foundation in international management,
                finance, and entrepreneurship.
              </p>
            </div>

            <div className="program-card">
              <h3>Professional Diplomas</h3>
              <p>
                Industry-focused programs designed for career
                acceleration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="why-section">
        <div className="container">
          <h2 className="section-title light">Why Choose Ascencia</h2>

          <div className="why-grid">
            <div className="why-card">
              <h4>International Faculty</h4>
              <p>Learn from globally experienced business experts.</p>
            </div>

            <div className="why-card">
              <h4>Industry Exposure</h4>
              <p>Strong corporate partnerships & real-world projects.</p>
            </div>

            <div className="why-card">
              <h4>Modern Campus</h4>
              <p>State-of-the-art facilities with collaborative spaces.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="container cta-content">
          <h2>Ready to Begin Your Journey?</h2>
          <button className="secondary-btn">Apply Now</button>
        </div>
      </section>
    </>
  );
}

export default Home;
