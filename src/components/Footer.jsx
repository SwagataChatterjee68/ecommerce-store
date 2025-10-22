import React from "react";
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer-container">
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <h2 className="newsletter-title">Want to know about upcoming Offers?</h2>
        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Enter Email *"
            className="newsletter-input"
          />
          <button className="newsletter-btn">Subscribe</button>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="footer-main">
        <div className="footer-columns">
          {/* Social Section */}
          <div className="footer-col">
            <h3 className="footer-title">LET’S GET SOCIAL</h3>
            <div className="social-icons">
              <FaFacebookF />
              <FaTwitter />
              <FaPinterestP />
              <FaInstagram />
              <FaYoutube />
              <FaTiktok />
            </div>
          </div>

          {/* Customer Care */}
          <div className="footer-col">
            <h3 className="footer-title">CUSTOMER CARE</h3>
            <ul className="footer-links">
              <li>Contact</li>
              <li>Size Chart</li>
              <li>Gift Cards</li>
              <li>Membership Card</li>
              <li>Track Order</li>
              <li>Wishlist</li>
              <li>Store Locator</li>
            </ul>
          </div>

          {/* Clothing Care */}
          <div className="footer-col">
            <h3 className="footer-title">CLOTHING CARE</h3>
            <ul className="footer-links">
              <li>Clothing Care</li>
            </ul>
          </div>

          {/* Company Info */}
          <div className="footer-col">
            <h3 className="footer-title">COMPANY</h3>
            <ul className="footer-links">
              <li>Blog & News</li>
              <li>Our Story</li>
              <li>Billing & Payments</li>
              <li>How To Order</li>
              <li>Privacy Policy</li>
              <li>Terms of Services</li>
              <li>Refund, Return & Exchange Policy</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        © iNFINITY Mega Mall 2025 | All rights reserved.
      </div>
    </footer>
   
  );
}
