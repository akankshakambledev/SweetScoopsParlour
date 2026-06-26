import "./Footer.css";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footerWeb">
      <div className="footer-container">

        {/* Left Section */}
        <div className="footer-section">
          <h3>KNOW US BETTER</h3>
          <ul>
            <li>Blogs</li>
            <li>Store Locator</li>
            <li>Career</li>
          </ul>
        </div>

        {/* Middle Section */}
        <div className="footer-section">
          <h3>QUERIES</h3>
          <ul>
            <li>Business Partner</li>
            <li>Franchise Enquiry</li>
            <li>Support</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-brand">
          <h1>Sweet Scoop's</h1>
          <p>Serving Happiness Everyday</p>
        </div>

      </div>

      <hr />

      {/* Social Icons */}
      <div className="social-icons">
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaLinkedinIn /></a>
      </div>

      <div className="copyright">
        Copyright © 2026 Scoops Ice Cream. All Rights Reserved.
      </div>

      {/* Scroll Top Button */}
      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;