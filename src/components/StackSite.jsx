import React from "react";
import NailSalon from '../assets/nail-salon.png';
import Truck from '../assets/truck.png';
import NailTech from '../assets/nail-tech.png';
import MTD from '../assets/MTD.png';
import Roof from '../assets/roofing.png';
import Individual from '../assets/individual.png';

 
export default function StackedSite() {
      const clients = [
    {name: '', photo: MTD},
    {name: '', photo: NailSalon},
    {name: '', photo: NailTech},
    {name: '', photo: Truck},
    {name: '', photo: Roof},
    {name: '', photo: Individual},
  ];
  return (
    <div className="stacked-site-root">
      <style>{`
      /* Remove ALL vertical gaps between sections & spacers */
        section,
        .spacer,
        div,
        p,
        h1, h2, h3, h4, h5, h6 {
        margin-top: 0 !important;
        margin-bottom: 0 !important;
        padding-top: 0;
        padding-bottom: 0;
        }
        /* Page background (full-width gradient) */
        .stacked-site-root {
          min-height: 100vh;
          width: 100%;
          background: linear-gradient(to top, black 0%, #3e5b6d 100%);
          color: white;
          font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          overflow-x: hidden;
        }

        /* Floating section card */
        .section {
          width: 90%;
          max-width: 1100px;
          margin: 0px auto;
          padding: 36px 40px;
          background: #0d1117; /* dark section background */
        //   border-radius: 16px;
          box-shadow: 0 18px 40px rgba(2,8,23,0.6);
          position: relative;
          z-index: 3; /* sit above spacer */
        }

        .section h1, .section h2 {
          margin: 0 0 12px 0;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .section p {
          margin: 0;
          opacity: 0.85;
          line-height: 1.6;
        }

        /* Spacer (the "div" between sections) */
        .spacer {
          position: relative;
          width: 90%;
          max-width: 1100px;
          height: 100px; /* the div itself */
          margin: -20px auto 80px; /* negative top margin so it visually stacks under the next section */
          background-image: linear-gradient(to right top, #283f4a, #253b46, #233741, #20343d, #1e3039);
        //   border-radius: 12px;
          box-shadow: 0 12px 30px rgba(2,8,23,0.45);
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 28px;
          z-index: 2; /* under section, above background */
        }

        /* The large counting number that sits 50px taller than the spacer (250px tall visual) */
        .spacer .big-num {
          position: absolute;
          top: -100px; /* 50px taller than the spacer so it sticks out */
          height: 250px; /* visual height */
          display: flex;
          align-items: center;
          font-size: 120px;
          font-weight: 800;
          opacity: ;
          letter-spacing: 6px;
          user-select: none;
          z-index: 1; /* behind section but still visible */
        }

        /* Make number responsive */
        @media (max-width: 640px) {
          .spacer .big-num { font-size: 56px; }
          .section { padding: 28px; margin: 48px auto; }
          .spacer { padding: 20px; margin: -10px auto 48px; }
        }

        /* different alignments for each spacer column content */
        .spacer.align-left .col-left { justify-content: flex-start; }
        .spacer.align-left .col-right { justify-content: flex-end; }

        .spacer.align-right .col-left { justify-content: flex-end; }
        .spacer.align-right .col-right { justify-content: flex-start; }

        .spacer.align-center .col-left,
        .spacer.align-center .col-right { justify-content: center; }

        .spacer .col-left, .spacer .col-right {
          display: flex;
          align-items: center;
        }

        /* subtle inner content styles */
        .muted {
          opacity: 0.85;
        }

        .lead {
          font-size: 18px;
          margin-bottom: 8px;
        }

      `}</style>

      {/* Hero Section */}
      <section className="section"  >
    <header className="hero d-flex align-items-center py-5" style={{backgroundColor:'#fff8e1'}}>
      <div className="container text-center text-md-start d-flex flex-column align-items-center">
        
        <div className="row align-items-between ">
          <div className="col-md-6 text-start mb-5">
            <h2 className="text-warning fw-bold mb-2">Bumbre LLC</h2>
            <h1 className="display-4 fw-bold text-dark">Fast. Friendly. Reliable Tax Filing.</h1>
            <p className="lead text-dark mt-3">...nails salon owners, Truck Driver, Tree Business Owner, W2 workers, or freelancers, I'll file your tax.</p>

            <div className="mt-4 d-flex flex-wrap gap-2">
              <a href="tel:+17043034112" className="btn btn-warning btn-lg shadow">Call/Text Me</a>
              <a href="#whoIHelp" className="btn btn-outline-dark btn-lg shadow">Learn About My Services</a>
            </div>

            {/* <ul className="list-inline text-muted mt-4 small">
              <li className="list-inline-item">✔ Simple, step-by-step guidance</li>
              <li className="list-inline-item">✔ Personal attention</li>
              <li className="list-inline-item">✔ Affordable, fair pricing</li>
            </ul> */}
          </div>

          <div className="col-md-4 mt-4 mt-md-0 text-center">
            <div className="card shadow-sm border-0">
                {/* <img src={tom} alt="Tom — tax help" className="img-fluid rounded-top" />               */}
                {/* <div className="card-body text-start">
                <h5 className="card-title fw-bold">Get Help in 3 Simple Steps</h5>
                <p className="card-text small text-dark">Reach out via phone or WhatsApp, I’ll guide you on what you need, and then I’ll handle everything for you. No forms, no stress.</p>
                <a href="#contact" className="btn btn-sm btn-warning text-dark shadow">Start Now</a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </header>
      </section>

      {/* Spacer 01: under hero, with big number 01 aligned left column start */}
<div className="spacer d-flex justify-content-between align-items-center bg-dark text-white position-relative"  >
  {/* Left column */}
  <div className="d-flex align-items-center ps-4">
    <small className="text-muted"> </small>
  </div>
  {/* Right column */}
<div className="d-flex align-items-center pe-4">
  <div className="text-start">
    <div className="fw-bold">Bold Text Here</div>
    <small className="text-muted">Supporting small text</small>
  </div>
</div>
  {/* Right column */}
  <div className="d-flex align-items-center pe-4">
    <small className="text-muted"> </small>
  </div>

  {/* Big number */}
  <div className="position-absolute fw-bold text-white big-num" >
    W2
  </div>
</div>

      {/* Why Choose Us Section */}
<section id="whoIHelpTwo" className="section" style={{backgroundColor: '#ffffffff'}}>
  <div className="container py-5">
    <h2 className="fw-bold text-center mb-4">Who I Help</h2>
    <p className="text-center text-muted mb-5">I work with a variety of individuals to help them succeed in their businesses.</p>
    <div className="row g-4">
      {clients.map((c, i) => (
        <div className="col-md-4" key={i}>
          <div className="position-relative">
            <img 
              src={c.photo} 
              alt={c.name} 
              className="img-fluid rounded shadow" 
              style={{height:'250px', objectFit:'cover', width:'100%'}} 
            />

            {/* Semi-transparent yellow overlay */}
            <div 
              className="position-absolute top-0 start-0 w-100 h-100 rounded"
              style={{backgroundColor: 'rgba(172, 172, 172, 0.14)'}}
            ></div>

            {/* Text */}
            <div 
              className="position-absolute top-50 start-50 translate-middle text-dark fw-bold fs-3 text-center"
              style={{textShadow: '2px 2px 4px rgba(255, 255, 255, 0.96)'}}
            >
              {c.name}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Spacer 02: under Why Choose Us, big number 02 aligned right column start */}
      <div className="spacer align-right" aria-hidden>
        <div className="col-left">
          <div style={{fontSize: 14}} className="muted">Left smaller detail</div>
        </div>
        <div className="col-right">
          <div style={{fontSize: 16}} className="muted">Right-side detail</div>
        </div>
        <div className="big-num" style={{right: 28}}>02</div>
      </div>

      {/* Our Services Section */}
      <section className="section">
        <h2 style={{fontSize: '30px'}}>Our Services</h2>
        <p className="lead muted">A concise list of what you deliver — service one, service two, service three.</p>
        <p style={{marginTop: 12}}>
          Consider short cards or icons inside this section when you expand the design.
        </p>
      </section>

      {/* Spacer 03: under Our Services, big number 03 aligned center */}
      <div className="spacer align-center" aria-hidden>
        <div className="col-left">
          <div style={{fontSize: 14}} className="muted">Variation A</div>
        </div>
        <div className="col-right">
          <div style={{fontSize: 14}} className="muted">Variation B</div>
        </div>
        <div className="big-num" style={{left: '50%', transform: 'translateX(-50%)'}}>03</div>
      </div>

      {/* How Do We Do It Section */}
      <section className="section" style={{marginBottom: 140}}>
        <h2 style={{fontSize: '30px'}}>How Do We Do It?</h2>
        <p className="lead muted">Describe your process or workflow in a few short steps.</p>
        <p style={{marginTop: 12}}>Keep it clear and friendly — the goal is to remove friction for your audience.</p>
      </section>
    </div>
  );
}
