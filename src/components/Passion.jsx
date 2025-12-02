import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import "./NextSection.css"; // Custom CSS
import callIcon from "../assets/phone.png"; // replace with actual icons
import emailIcon from "../assets/email.png";
import arrowIcon from "../assets/up-arrow.png";
import img1 from "../assets/imaged.png";
import img2 from "../assets/imagea.png";
import img3 from "../assets/imageb.png";
import img4 from "../assets/MTD.png";
import forms from "../assets/pexels/forms.jpg";

export default function Passion() {
  return (
<section className="">
  <div className="container py-5 experience-section mt-5 p-4 rounded">

    {/* Row 1 */}
    <div className="row mb-4 py-5">
      <div className="col-12 text-center">
        <h1 className="experience-title">Who I Help</h1>
      </div>
    </div>

    {/* Row 2 */}
    <div className="row align-items-start">

      {/* LEFT IMAGE - takes full width on mobile, stays left on desktop */}
      <div className="col-12 col-md-4 mb-4 mb-md-0 text-center text-md-start">
        <img src={forms} alt="Experience" className="img-fluid rounded shadow" />
      </div>

      {/* RIGHT SIDE: 3 items */}
      <div className="col-12 col-md-8">

        <div className="row g-2">

          {/* Item 1 */}
          <div className="col-12 col-md-4 py-3 text-center text-md-start">
            <h3 className="h5 fw-bold mb-2">Business Tax Preparation</h3>
            <p className="mb-0">Comprehensive federal and state returns for Businesses LLCs, Self-Employed, 1099, Schedule C</p>
          </div>

          {/* Item 2 */}
          <div className="col-12 col-md-4 py-3
                          border-top border-md-top-0 border-md-start
                          text-center text-md-start">
            <h3 className="h5 fw-bold mb-2">Individual Tax Preparation</h3>
            <p className="mb-0">Accurate filing that maximizes deductions and minimizes stress. W2, Schedule A.</p>
          </div>

          {/* Item 3 */}
          <div className="col-12 col-md-4 py-3
                          border-top border-md-top-0 border-md-start
                          text-center text-md-start">
            <h3 className="h5 fw-bold mb-2">Year Round Tax Planning &amp; Strategy</h3>
            <p className="mb-0">Guidance to reduce liabilities and keep more of what you earn.</p>
          </div>

        </div>

      </div>

    </div>

  </div>
</section>
    
  );
}