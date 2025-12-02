import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
import docImg1 from "../assets/pexels/image1.jpg";
import docImg2 from "../assets/pexels/image3.jpg";
import docImg3 from "../assets/pexels/image5.jpg";
import docImg4 from "../assets/pexels/image6.jpg";
import docImg9 from "../assets/pexels/image9.jpg";
import IRS from "../assets/pexels/Irs.png";

import w2 from "../assets/pexels/w2.png";


export default function Documents() {
    return (
        <section className="documents-section py-5">
            <div className="container">

                {/* ROW 1 */}
                <div className="row mb-4 gap-2 px-2 d-flex justify-content-between" style={{ height: "300px" }}>

                    {/* Column 1: Text + Images */}
                    <div className="col-md-7 d-flex p-4 h-100 bg-dark text-light rounded overflow-hidden flex-column flex-md-row">

                        {/* Left Text */}
                        <div className="d-flex flex-column pe-2 justify-content-end col-md-6 mb-3 mb-md-0">
                            <h2 className="home-title">Business Registration</h2>
                            <p className="home-description">
                                You need help register your business with the State? Contact me. I'll help you with IRS and Secretary of States.
                            </p>
                        </div>

                        {/* Right Images */}
                        <div className="d-flex gap-2 col-6" style={{ height: "100%" }}>
                            <img
                                src={IRS}
                                alt="Home page 1"
                                className="  rounded flex-fill"
                                style={{
                                    objectFit: "cover",
                                    height: "70%",         // fill parent height on desktop
                                    maxHeight: "200px"      // limit height on mobile
                                }}
                            />
                            {/* <img
                                src={docImg2}
                                alt="Home page 2"
                                className="shadow rounded flex-fill"
                                style={{
                                    objectFit: "cover",
                                    height: "100%",
                                    maxHeight: "200px"
                                }}
                            /> */}
                        </div>

                    </div>

                    {/* Column 2: Text + Image */}
                    <div className="col-md-4 d-flex h-100 bg-accent   rounded p-4 flex-column flex-md-row">

                        <div className="d-flex flex-column justify-content-end col-md-6 mb-3 mb-md-0 pe-3">
                            <h2>Online Filing</h2>
                            <p>Submit forms and applications online for faster processing.</p>
                        </div>

                        <div className="col-6 p-0 position-relative" style={{ minHeight: "150px" }}>
                            <img
                                src={w2}
                                alt="Document 3"
                                className="position-absolute rounded w-100 h-100"
                                style={{ objectFit: "cover", bottom: 0 }}
                            />
                        </div>

                    </div>

                </div>

                {/* ROW 2 */}
<div className="row custom-row-300 px-2 ">

  {/* LEFT SIDE */}
  <div className="col-md-6 d-flex flex-column p-4 rounded flex-md-row bg-accent h-100">

    {/* Text Block */}
    <div className="text-block p-2 d-flex flex-column justify-content-end col-12 col-md-4 mb-3 mb-md-0">
      <h2>Business Records</h2>
      <p>Keep your personal document organize and maintain your business documents for compliance and reporting.</p>
    </div>

    {/* Images Container */}
    <div className="d-flex col-12 col-md-8 gap-2 img-pair-container">

      <div className="img-box">
        <img src={docImg9} alt="Document 4" />
      </div>

      <div className="img-box">
        <img src={docImg2} alt="Document 5" />
      </div>

    </div>

  </div>

  {/* RIGHT SIDE */}
  <div className="col-md-6 d-flex align-items-center justify-content-center ">
    <div className="text-center important-notice p-4 h-100 d-flex flex-column justify-content-center">
    <h2>Important Notices</h2>
    <p>Stay informed about deadlines and updates for your business and tax documents.</p>
    </div>
  </div>

</div>

            </div>
        </section>
    );
}