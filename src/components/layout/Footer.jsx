import { FaGithub, FaLinkedinIn, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

import { MdOutlineEmail } from "react-icons/md";

import { Link } from "react-router-dom";

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          <div>
            <h3>Vikas Kole</h3>

            <p>
              Full-Stack Developer (MERN) &
              UI/UX Designer passionate
              about creating digital
              experiences that make a
              difference.
            </p>

            <div className="footer-socials">

              <a href="https://github.com/GHOSTs-OCTOPUS" target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>

              <a href="https://www.linkedin.com/in/vikas-kole-vk786/" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn />
              </a>

              <a href="https://www.instagram.com/kolevikki786/" target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>

              <a href="mailto:kolevikasxyz@gmail.com" target="_blank" rel="noopener noreferrer">
                <MdOutlineEmail />
              </a>
              <a href="https://x.com/vikaskoledev" target="_blank" rel="noopener noreferrer">
                <FaXTwitter />
              </a>

              <a href="https://wa.me/917219447058" target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
              </a>

            </div>
          </div>

          <div>
            <h4>Quick Links</h4>

            <ul>

              <li>
                <Link to="/" > » Home</Link>
              </li>

              <li>
                <Link to="/about"> » About</Link>
              </li>

              <li>
                <Link to="/projects"> » Projects</Link>
              </li>

              <li>
                <Link to="/pricing"> » Pricing</Link>
              </li>

              <li>
                <Link to="/contact"> » Contact</Link>
              </li>

            </ul>
          </div>

          <div>
            <h4>Get In Touch</h4>

            <p>
              Open to new opportunities
              and exciting projects.
            </p>

            <MdOutlineEmail />&nbsp;
            <a className="footer-email" href="mailto:kolevikasxyz@gmail.com">
              kolevikasxyz@gmail.com
            </a>
            
          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Vikas Kole.
            All rights reserved.
          </p>

          <p>
            Made with <>❤️</> by <a href="https://github.com/GHOSTs-OCTOPUS" target="_blank">GHOSTs-OCTOPUS</a>. 
          </p>

        </div>

      </div>

    </footer>
  );
}