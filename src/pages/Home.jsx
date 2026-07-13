import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import Services from "../components/home/Services";
import FeaturedProjects from "../components/home/FeaturedProjects";
import ClientSection from "../components/home/ClientSection";
import SocialSection from "../components/home/SocialSection";
import CTA from "../components/home/CTA";
import Location from "../components/home/Location";
import "../components/home/home.css";
import SEO from "../components/seo/SEO";



export default function Home() {
  return (
    <>
      <SEO
          title="Freelance Web Developer | Vikas Kole in metropolitan city in india"
          description="Freelance React Developer helping startups and businesses build modern websites."
          keywords="react developer, freelance web developer, frontend developer"
          url="https://vikaskoledev.vercel.app"
          image="https://vikaskoledev.vercel.app/og-image.png"
        />

      <Hero />
      <Stats />
      <Services />
      <FeaturedProjects />
      <ClientSection />
      <SocialSection />
      <CTA />
      <Location />
    </>
  );
}