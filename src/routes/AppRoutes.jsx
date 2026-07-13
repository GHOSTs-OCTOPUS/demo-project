import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Projects from "../pages/Projects";
import GraphicDesign from "../pages/GraphicDesign";
import Pricing from "../pages/Pricing";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import PageTransition from "../components/common/PageTransition";
import ProjectDetails from "../pages/ProjectDetails";

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<PageTransition>
          <Home />
        </PageTransition>} />

        <Route path="/about" element={<PageTransition>
          <About />
        </PageTransition>} />

        <Route path="/projects" element={<PageTransition>
          <Projects />
        </PageTransition>} />
          
        <Route path="/projects/:slug" element={<PageTransition>
          <ProjectDetails />
        </PageTransition>}/>

        <Route path="/graphic-design" element={<PageTransition>
          <GraphicDesign />
        </PageTransition>} />

        <Route path="/pricing" element={<PageTransition>
          <Pricing />
        </PageTransition>} />

        <Route path="/contact" element={<PageTransition>
          <Contact />
        </PageTransition>} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}