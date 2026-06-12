function Contact() {
    return (
      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-content">
            <span className="contact-tag">
              GET IN TOUCH
            </span>
  
            <h2>Contact Us</h2>
  
            <p>
            If you would like to collaborate with us on or use our AI safety services please get in touch with us by emailing:
            </p>

            <ul className="contact-list">
    <li>
    Aditi (aka Baarish), Research Development and Grants Specialist baarish@tattle.co.in
    </li>

    <li>
    Tattle Admin: admin@tattle.co.in
    </li>
  </ul>
          </div>
  
          <form className="contact-form">
            <input
              type="text"
              placeholder="Full Name"
            />
  
            <input
              type="email"
              placeholder="Email Address"
            />
  
            <input
              type="text"
              placeholder="Organization"
            />
  
            <textarea
              rows="6"
              placeholder="Tell us about your project"
            />
  
            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </section>
    );
  }
  
  export default Contact;