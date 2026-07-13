import { Link } from "react-router-dom";

export default function FinalCTA() {
  return (
    <section className="section">

      <div className="container">

        <div className="about-cta">

          <span>
            LET'S CONNECT
          </span>

          <h2>
            If you have an idea
            worth building,
            I'd love to hear
            about it
          </h2>

          <p>
            Whether it's a business website,
            landing page, redesign or a new
            product concept, I'm always open
            to meaningful collaborations.
          </p>

          <div className="cta-buttons">

            <Link
              to="/contact"
              className="btn-primary"
            >
              Start a Conversation
            </Link>

            <Link
              to="/projects"
              className="btn-outline"
            >
              View My Work
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}