import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// import "./NextSection.css"; // Custom CSS
import callIcon from "../assets/phone.png"; // replace with actual icons
import emailIcon from "../assets/email.png";
import arrowIcon from "../assets/up-arrow.png";
import img1 from "../assets/pexels/image2.jpg";
import img2 from "../assets/pexels/image7.jpg";
import img3 from "../assets/pexels/image8.jpg";
import img4 from "../assets/pexels/image4.jpg";
import img5 from "../assets/imagea.png";

export default function Contact() {
  return (
    <section className="next-section container my-5">
      {/* Row 1 */}
      <div className="row mb-4">
        {/* Column 1 */}
        <div className="col-md-6 d-flex flex-column justify-content-between ">
          <div>
            <p className="intr o-text">
I’m Tom Bumbre, a tax preparer and business support specialist dedicated to helping individuals and small businesses stay organized and confident.
</p>
<p>
I help clients with accurate tax filing, setting up their businesses, and keeping important documents in order throughout the year.
My goal is to make every financial and administrative step as smooth and stress-free as possible. Give me a call. </p>
          </div>

          {/* Contact Info */}
            <div className="d-flex mb-3 py-4 ">
            {/* Call Today */}
                <div className="contact me-4">
                    <img src={callIcon} alt="Call" className="contact-icon" />
                    <div>
                    <span className="contact-label">Call Today</span>
                    <p className="contact-info">
                        <a href="tel:7043034112" className="text-decoration-none text-dark">
                        704 3034112
                        </a>
                    </p>
                    </div>
                </div>

                {/* Email Me */}
                <div className="contact ">
                    <img src={emailIcon} alt="Email" className="contact-icon" />
                    <div>
                    <span className="contact-label">Email Me</span>
                    <p className="contact-info">
                        <a href="mailto:tom@example.com" className="text-decoration-none text-dark">
                        tom@example.com
                        </a>
                    </p>
                    </div>
                </div>
            </div>

          {/* Lets Talk Button */}
          <a href="tel:7043034112" className="btn btn-dark rounded-pill border-0 mb-3 w-50 bg-green">
            Lets Talk Brief  
          </a>
        </div>

        {/* Column 2 */}
<div className="col-md-6 overflow-hidden scroll-images">
  <div className="scroll-images-track">
    {[img1, img2, img3, img4,].map((img, idx) => (
      <img src={img} key={idx} className="scroll-img" />
    ))}

    {/* duplicate for infinite loop */}
    {[img1, img2, img3, img4].map((img, idx) => (
      <img src={img} key={`dup-${idx}`} className="scroll-img" />
    ))}
  </div>
</div>
      </div>

      {/* Row 2 */}
<div className="row business-list" style={{ height: "200px" }}>

  {/* Column 1 */}
  <div className="col-md-4 border-end d-flex align-items-center justify-content-center">
    <div className="text-center">
      <h4>Worked 100+ People and Businesses</h4>
      <p>Clients around states</p>
    </div>
  </div>

  {/* Column 2 WITH 2 ROWS */}
  <div className="col-md-8">

    {/* Row 1 inside Column 2: scrolling list */}
    <div className="row h-50 overflow-hidden d-flex align-items-center scroll-business">
      <div className="scroll-business-track d-flex">
        {[
          "Nail Salons",
          "Nail Tech",
          "Truck Drivers",
          "Tree Service",
          "Roofing",
          "Car Detail",
          "Nail Tech",
          "Nail Salons",
          "Tree Service",
          "Roofing",
          "Car Detail",
          "Nail Tech",
          "W2 Workers",
          "1099",
          "Tax Credits",
        ].map((name, idx) => (
          <div key={idx} className="business-item me-1">
            {name}
          </div>
        ))}
      </div>
    </div>

    {/* Row  inside Column 2 */}
    <div className="row h-50 d-flex align-items-center px-3">
  {/* Heading stays fixed */}
  {/* <h5 className="m-0 fw-bold">Clients I’ve Helped</h5> */}

  {/* Scrollable list only */}
  <div className="scrolling-list mt-2">
    <div className="scroll-track d-flex">
      {[
        "W-2 Employees",
        "1099 Contractors",
        "1040 Filers",
        "Schedule C",
        "Self-Employed",
        "Small Business Owners",
        "Partnerships (1065)",
          "Amended Returns",
        "Tax Credits Assistance"
      ].map((item, idx) => (
        <div key={idx} className="scroll-item px-1 py-1 border rounded-pill bg-light me-1">
          {item}
        </div>
      ))}

      {/* Duplicate items for seamless loop */}
      {[
        "W-2 Employees",
        "1099 Contractors",
        "1040 Filers",
        "Schedule C",
        "Self-Employed",
        "Small Business Owners",
        "Partnerships (1065)",
        "S-Corps (1120-S)",
        "C-Corps (1120)",
        "Amended Returns",
        "Tax Credits Assistance"
      ].map((item, idx) => (
        <div key={`dup-${idx}`} className="scroll-item px-1 py-1 border rounded-pill bg-light me-1">
          {item}
        </div>
      ))}
    </div>
  </div>
</div>

  </div>
</div>
    </section>

    
  );
}