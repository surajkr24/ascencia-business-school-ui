import "../styles/about.css";

function About() {
  return (
    <>
      {/* HERO */}
      <section className="about-hero">
        <div className="container">
          <h1>About Ascencia</h1>
          <p>
            A globally focused institution shaping future-ready
            business leaders through innovation and excellence.
          </p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="about-overview">
        <div className="container overview-flex">
          <div className="overview-text">
            <h2 className="section-title">Our Institution</h2>
            <p>
              Ascencia Business School delivers world-class education
              with a strong emphasis on international exposure,
              practical learning, and leadership development.
            </p>
            <p>
              Our curriculum integrates academic excellence with
              industry collaboration to prepare students for
              dynamic global markets.
            </p>
          </div>

          <div className="overview-image">
            <img
              src="https://images.unsplash.com/photo-1529070538774-1843cb3265df"
              alt="Campus"
            />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>

          <div className="values-grid">
            <div className="value-card">
              <h4>Integrity</h4>
              <p>Commitment to ethical leadership and accountability.</p>
            </div>

            <div className="value-card">
              <h4>Innovation</h4>
              <p>Encouraging creativity and forward-thinking mindset.</p>
            </div>

            <div className="value-card">
              <h4>Excellence</h4>
              <p>Delivering the highest academic standards globally.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
