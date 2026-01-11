import "./Contact.css";
import Navbar from "../components/Navbar";


const Contact = () => {
  return (
    <>
      <Navbar />

      <div className="contact-page">
        <h1>Contact Us</h1>
        <p className="contact-subtitle">
          Have questions or feedback? We'd love to hear from you.
        </p>

        <div className="contact-container">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>Email: support@vora.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: India</p>
          </div>

          {/* Contact Form */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;
