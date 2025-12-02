import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import tom from "../assets/image.png";
// import "./HeroSection.css"; // ← import the CSS file

export default function HeroSection() {
  return (
    <section className="hero-section">

      {/* TOP CONTENT */}
      <div className="container pt-4">
        <div className="row align-items-stretch">

          {/* LEFT COLUMN */}
          <div className="col-md-8 d-flex flex-column hero-left">
            <h4 className="intro-text">Hey There, I'm bb</h4>

            <h1 className="hero-name">
              Tom <span className="text-green">Bumbre</span>
            </h1>

            <p className="hero-description">
              I provide affordable, reliable tax preparation services for individuals
              and small businesses. Helping you file confidently and get the maximum refund.
            </p>
          </div>

          <div className="col-md-4 d-flex flex-column align-items-end justify-content-end hero-right">
            <p className="location-text">Based in Charlotte, NC</p>
          </div>

        </div>
      </div>

      {/* IMAGE PANEL */}
      <div className="container position-relative hero-image-wrapper">

        {/* MAIN IMAGE */}
        <img src={tom} alt="Tom Bumbre" className="hero-image" />

        {/* GRADIENT OVERLAY */}
        <div className="hero-gradient" />

        {/* TEXT TAG */}
        <div className="hero-tag">
          <h3>Tax Preparer | Since 2010</h3>
        </div>

      </div>
    </section>
  );
}