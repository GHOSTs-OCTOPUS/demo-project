import AboutHero from "../components/about/AboutHero";
import StorySection from "../components/about/StorySection";
import ExperienceTimeline from "../components/about/ExperienceTimeline";
import FinalCTA from "../components/about/FinalCTA";

import "../components/about/about.css";

export default function About() {
  return (
    <>
      <AboutHero />
      <StorySection />
      <ExperienceTimeline />
      <FinalCTA />
    </>
  );
}