import "../styles/contact.css";

function Contact() {
  return (
    <>
      {/* HERO */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Let’s connect and build your future together.</p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section">
        <div className="container contact-flex">
          <div className="contact-info">
            <h2 className="section-title">Get in Touch</h2>
            <p><strong>Address:</strong> Malta Business District</p>
            <p><strong>Email:</strong> info@ascencia.edu</p>
            <p><strong>Phone:</strong> +356 1234 5678</p>
          </div>

          <div className="contact-form">
            <form>
              <input type="text" placeholder="Full Name" />
              <input type="email" placeholder="Email Address" />
              <textarea placeholder="Your Message" rows="5"></textarea>
              <button type="submit" className="primary-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="map-section">
        <iframe
          title="ascencia-location"
          src="https://maps.google.com/maps?q=malta&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </section>
    </>
  );
}

export default Contact;
