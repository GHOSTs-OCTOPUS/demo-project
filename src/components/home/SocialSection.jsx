import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope
} from "react-icons/fa";

export default function SocialSection() {
  return (
    <section className="section">

      <div className="container">

        <div className="social-grid">

          <div className="social-card">
            <FaGithub />
            <h3>GitHub</h3>
          </div>

          <div className="social-card">
            <FaLinkedinIn />
            <h3>LinkedIn</h3>
          </div>

          <div className="social-card">
            <FaInstagram />
            <h3>Instagram</h3>
          </div>

          <div className="social-card">
            <FaEnvelope />
            <h3>Email</h3>
          </div>

        </div>

      </div>

    </section>
  );
}