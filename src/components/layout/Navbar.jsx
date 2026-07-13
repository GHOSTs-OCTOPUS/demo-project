import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { FaGithub, FaLinkedinIn, FaInstagram, FaBars, FaTimes, FaTwitter } from "react-icons/fa";

import { FiDownload } from "react-icons/fi";

import { motion, useScroll, } from "framer-motion";

import "./Navbar.css";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const { scrollY } = useScroll();

  return (
    <motion.header initial={{ y:-100,}} animate={{ y:0,}} transition={{ duration: 0.5, }}
     className="navbar">
      <div className="container navbar-container">

        <Link to="/" className="logo">
          Vikas&nbsp;&nbsp;Kole
          <p className="logo-subtitle">Full-Stack Developer & UI/UX Designer</p>
        </Link>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink onClick={closeMenu} to="/">
            Home
          </NavLink>

          <NavLink onClick={closeMenu} to="/about">
            About
          </NavLink>

          <NavLink onClick={closeMenu} to="/projects">
            Projects
          </NavLink>

          <NavLink onClick={closeMenu} to="/graphic-design">
            Graphic Design
          </NavLink>

          <NavLink onClick={closeMenu} to="/pricing">
            Pricing
          </NavLink>

          <NavLink onClick={closeMenu} to="/contact">
            Contact
          </NavLink>
        </nav>

        <div className="navbar-right">

          <div className="social-icons">
            <a
              href="https://github.com/GHOSTs-OCTOPUS"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/vikas-kole-vk786/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/kolevikki786/"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram />
            </a>

            <a
              href="https://twitter.com/vikaskoledev"
              target="_blank"
              rel="noreferrer"
            >
              <FaTwitter />
            </a>
            
          </div>

          <a
            href="/public/VIKAS KOLE 20260505.pdf"
            className="resume-btn"
            target="_blank"
          >
            <FiDownload />
            Resume
          </a>

          <button
            className="menu-btn"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >
            {menuOpen ? (
              <FaTimes />
            ) : (
              <FaBars />
            )}
          </button>

        </div>
      </div>
    </motion.header>
  );
}