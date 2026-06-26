import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClipboardList,
  FaUsers,
  FaStore,
  FaIceCream,
  FaInstagram,
  FaFacebookF,
  FaGoogle,
} from "react-icons/fa";

import "./Franchise.css";


const Franchise = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="franchise-hero">
        <div className="container">
          <div className="text-center mb-5">
            <h3 className="family-title">Be One of Us</h3>
            <h1 className="main-title">The Sweet Scoop's Family Awaits!</h1>
          </div>
           <div className="social-bar">
                          <a href="/">
                            <FaInstagram />
                          </a>
                          <a href="/">
                            <FaFacebookF />
                          </a>
                          <a href="/">
                            <FaGoogle />
                          </a>
                        </div>

          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="hero-heading">
                Turn Scoops into Success,
                <br />
                Franchise with Sweet Scoop's!
              </h2>

              <p>
                Dream of owning a premium ice cream destination? With Solos,
                you're not just starting a business, you're stepping into a
                legacy of excellence.
              </p>

              <p>
                Our signature recipes, proven business model, and expert support
                set you up for success from day one.
              </p>

              <p>
                From crafting unforgettable flavours to creating a luxurious
                experience, we're with you at every step.
              </p>

              <h4 className="hero-footer">
                Let's build India's most premium ice cream brand, one scoop at a
                time!
              </h4>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1563805042-7684c019e1cb"
                alt="Ice Cream Shop"
                className="img-fluid franchise-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="accordion" id="faqAccordion">
            {[
              "What is the franchise investment?",
              "What support will be provided?",
              "Will the interior work be done by the company or franchisee?",
            ].map((item, index) => (
              <div className="accordion-item mb-3" key={index}>
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed faq-btn"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#faq${index}`}
                  >
                    {item}
                  </button>
                </h2>

                <div
                  id={`faq${index}`}
                  className="accordion-collapse collapse"
                  data-bs-parent="#faqAccordion"
                >
                  <div className="accordion-body">
                    The estimated investment for a SweetScoop's franchise ranges from ₹12 Lakhs to ₹20 Lakhs, depending on the outlet size and location. This includes store setup, equipment, branding, initial inventory, and operational support. Contact our franchise team for a customized investment plan and detailed cost breakdown.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch With Us</h2>

          <div className="row g-4 mt-4">
            <div className="col-lg-4">
              <div className="contact-card">
                <FaMapMarkerAlt className="contact-icon" />
                <p>
                  Srusthi Bungalow No. 7/1, Ground Floor,
                  <br />
                  Balewadi High Street,
                  <br />
                  Pune 411045
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="contact-card">
                <FaPhoneAlt className="contact-icon" />
                <p>+91 8010218080</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="contact-card">
                <FaEnvelope className="contact-icon" />
                <p>info@solosicecreams.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

       {/* Support Section */}
      <section className="support-section py-5">
        <div className="container">

          <div className="section-heading">
            <h2>We've Got Your Back!</h2>
            <div className="underline"></div>
            <p style={{ color: "#9e4d92",textAlign: "center", }}>Everything You Need to Succeed!</p>
          </div>

          <div className="row g-0 support-wrapper">

            <div className="col-lg-3">
              <div className="support-card teal">
                <FaClipboardList className="support-icon" />
                <h4>STANDARD OPERATING PROCEDURES (SOPs)</h4>

                <p>
                  We provide step-by-step SOPs to maintain quality,
                  authenticity and efficiency in product preparation.
                </p>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="support-card lavender">
                <FaUsers className="support-icon" />
                <h4>FRANCHISE SUPPORT TEAM</h4>

                <p>
                  Our dedicated experts are just a call away to help
                  you navigate challenges and optimize operations.
                </p>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="support-card teal">
                <FaStore className="support-icon" />
                <h4>OPENING SUPPORT</h4>

                <p>
                  We'll kickstart your online presence by setting up
                  and managing your social media for the first month.
                </p>
              </div>
            </div>

            <div className="col-lg-3">
              <div className="support-card lavender">
                <FaIceCream className="support-icon" />
                <h4>PREMIUM ICE CREAM SUPPLY</h4>

                <p>
                  We ensure a seamless supply of our signature ice creams
                  and trusted sourcing support.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default Franchise;