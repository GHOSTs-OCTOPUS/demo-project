import { FiCheck } from "react-icons/fi";
import { motion } from "framer-motion";

export default function PricingCard({
  plan
}) {
  return (
    <motion.div whileHover={{ y:-12,}} transition={{ duration: 0.3,}}
      className={
        plan.popular
          ? "pricing-card popular"
          : "pricing-card"
      }
    > 

      {plan.popular && (
        <span className="popular-badge">
          Most Popular
        </span>
      )}

      <h3>{plan.title}</h3>

      <h2>{plan.price}</h2>

      <p>{plan.description}</p>

      <ul>

        {plan.features.map(
          (feature, index) => (
            <li key={index}>
              <FiCheck />
              {feature}
            </li>
          )
        )}

      </ul>

      <button className="btn-primary">
        Get Started
      </button>

    </motion.div>
  );
}