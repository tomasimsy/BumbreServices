import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import img1 from "../assets/imagea.png";
import img2 from "../assets/imaged.png";
import img3 from "../assets/imagec.png";

export default function MyServices() {

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//           }
//         });
//       },
//       { threshold: 0.2 }
//     );

//     const elements = document.querySelectorAll(".reveal-on-scroll");
//     elements.forEach((el) => observer.observe(el));

//     return () => observer.disconnect();
//   }, []);

  return (
    <section className="my-services-section  py-5 mt-5">
      <div className="container">

        {/* ROW 1 */}
        <div className="row align-items-center mb-5">
          <div className="col-md-6">
            <h2 className="section-title text-uppercase mb-2">My Services</h2>
            <p className="section-description">
              I provide professional services designed to help individuals and 
              small businesses grow, stay compliant, and unlock new opportunities.
            </p>
          </div>

          <div className="col-md-6 text-md-end text-center mt-4 mt-md-0">
            <a href="tel:7043034112" className="btn px-4 py-2 rounded-pill call-btn bg-dark text-decoration-none text-light">
            Call Me
            </a>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="row">

          <div className="col-12">
            <div className="row">

              {/* LEFT COLUMN */}
                <div className="col-md-12">

                    {/* Tax Prep */}
                    <div className="service-item mb-2">
                    <h2 className="service-title">XA Pp</h2>

                    <div className="service-description scroll-reveal d-flex align-items-center">
                        
                        {/* TEXT */}
                        <div className="col-8 pe-3 ">
                        <ul className="service-list">
                            <li>Individual Tax Filing (1040)</li>
                            <li>Self-Employed & 1099 Filing</li>
                            <li>Small Business Tax Preparation</li>
                            <li>Tax Amendments & Prior-Year Corrections</li>
                            <li>Maximizing Deductions & Credits</li>
                        </ul>
                        </div>

                        {/* IMAGE */}
                        <div className="col-4">
                        <img src={img2} alt="Tax Prep" className="service-img w-100" />
                        </div>

                    </div>
                </div>

                {/* Web Development */}
                <div className="service-item mb-2">
                    <h2 className="service-title">XA Pp</h2>

                    <div className="service-description scroll-reveal d-flex align-items-center">
                        
                        {/* TEXT */}
                        <div className="col-8 pe-3 ">
                        <ul className="service-list">
                            <li>Individual Tax Filing (1040)</li>
                            <li>Self-Employed & 1099 Filing</li>
                            <li>Small Business Tax Preparation</li>
                            <li>Tax Amendments & Prior-Year Corrections</li>
                            <li>Maximizing Deductions & Credits</li>
                        </ul>
                        </div>

                        {/* IMAGE */}
                        <div className="col-4">
                        <img src={img2} alt="Tax Prep" className="service-img w-100" />
                        </div>

                    </div>
                    </div>

                                    {/* Business Documents */}
                    <div className="service-item mb-2">
                    <h2 className="service-title">XA Pp</h2>

                    <div className="service-description scroll-reveal d-flex align-items-center">
                        
                        {/* TEXT */}
                        <div className="col-8 pe-3">
                        <ul className="service-list">
                            <li>Individual Tax Filing (1040)</li>
                            <li>Self-Employed & 1099 Filing</li>
                            <li>Small Business Tax Preparation</li>
                            <li>Tax Amendments & Prior-Year Corrections</li>
                            <li>Maximizing Deductions & Credits</li>
                        </ul>
                        </div>

                        {/* IMAGE */}
                        <div className="col-4">
                        <img src={img2} alt="Tax Prep" className="service-img w-100" />
                        </div>

                    </div>
                    </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="col-md-6 d-flex justify-content-center align-items-start">
                <div className="placeholder-box">
                  {/* Add image or illustration later */}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}