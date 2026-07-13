import { Link } from "react-router-dom";

export default function PricingCTA() {
  return (
    <section className="section">

      <div className="container">

        <div className="pricing-cta">

          <h2>
            Need a custom solution?
          </h2>

          <p>
            Let's discuss your project
            and create a package that
            fits your goals.
          </p>

          <Link
            to="/contact"
            className="btn-primary"
          >
            Contact Me
          </Link>

        </div>

      </div>

    </section>
  );
}