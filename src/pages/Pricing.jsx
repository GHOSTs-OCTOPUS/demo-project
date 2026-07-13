import pricingData from "../data/pricingData";

import PricingHero from "../components/pricing/PricingHero";
import PricingCard from "../components/pricing/PricingCard";
import FAQ from "../components/pricing/FAQ";
import PricingCTA from "../components/pricing/PricingCTA";

import "../components/pricing/pricing.css";

export default function Pricing() {
  return (
    <>
      <PricingHero />

      <section className="section">

        <div className="container">

          <div className="pricing-grid">

            {pricingData.map(plan => (
              <PricingCard
                key={plan.id}
                plan={plan}
              />
            ))}

          </div>

        </div>

      </section>

      <FAQ />

      <PricingCTA />
    </>
  );
}