import {
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub
} from "react-icons/fa";

export default function ContactInfo() {
  return (
    <div className="contact-info">

      <div className="info-card">
        <FaEnvelope />
        <h3>Email</h3>
        <p>
          hello@yourdomain.com
        </p>
      </div>

      <div className="info-card">
        <FaWhatsapp />
        <h3>WhatsApp</h3>
        <p>
          +91 9876543210
        </p>
      </div>

      <div className="info-card">
        <FaLinkedin />
        <h3>LinkedIn</h3>
        <p>
          linkedin.com/in/yourprofile
        </p>
      </div>

      <div className="info-card">
        <FaGithub />
        <h3>GitHub</h3>
        <p>
          github.com/yourprofile
        </p>
      </div>

    </div>
  );
}