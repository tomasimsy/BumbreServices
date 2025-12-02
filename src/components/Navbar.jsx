import React, { useEffect } from "react";

export default function Navbar() {
  // Collapse mobile menu on link click
  useEffect(() => {
    const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");
    const navbarCollapse = document.getElementById("navMenu");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
          new window.bootstrap.Collapse(navbarCollapse).toggle();
        }
      });
    });

    return () => {
      navLinks.forEach((link) =>
        link.removeEventListener("click", () => {})
      );
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#">
          <span className="brand-dot me-2" />
          Bumbre LLC
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#whoIHelpTwo">Who I Help</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#whoIHelp">What I Do</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#aboutme">About Me</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#Testimonials">Testimonials</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faq">FAQ</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}