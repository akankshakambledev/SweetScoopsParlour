import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './ReachUs.css'
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaPaperPlane,
  FaInstagram,
  FaFacebookF,
  FaGoogle,
} from "react-icons/fa";
import "./ReachUs.css";

const ReachUs = () => {

  // FIX: state added to capture values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: ""
  });

  // FIX: handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const navigate = useNavigate();

  return (
    <section className="reachus-section">
      <div className="container">

        {/* Heading */}
        <div className="section-title text-center">
          <span className="bg-text">CONTACT US</span>
          <h2>
            Get In <br />
            <span>Touch</span>
          </h2>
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

        <div className="row align-items-center g-4 mt-4">

          {/* Map */}
          <div className="col-lg-6">
            <div className="map-card">
              <iframe
                title="map"
                src="https://maps.google.com/maps?q=Pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
                allowFullScreen
                loading="lazy"
              ></iframe>

              <div className="floating-card">
                <FaMapMarkerAlt />
                <div>
                  <h6>Our Location</h6>
                  <p>Pune, Maharashtra</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="col-lg-6">
            <div className="contact-form">

              <div className="input-group-custom">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <div className="input-group-custom">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email ID"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="input-group-custom">
                    <input
                      type="text"
                      name="mobile"
                      placeholder="Mobile No."
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div className="input-group-custom mt-3">
                <textarea
                  rows="5"
                  name="message"
                  placeholder="Message..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
  className="send-btn"
  onClick={() => navigate("/")}
>
  <FaPaperPlane />
  Send Message
</button>

              <div className="contact-info">
                <div className="info-box">
                  <FaPhoneAlt />
                  <span>+91 9876543210</span>
                </div>

                <div className="info-box">
                  <FaEnvelope />
                  <span>SweetScoop17@gmail.com</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ReachUs;