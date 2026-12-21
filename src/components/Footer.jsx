import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mishti-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <h2>MISHTI SWEETS</h2>
          <p>A Legacy of Indian Sweetness</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/sweets">Sweets</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div>
            <a href="#contact">Instagram</a>
            <a href="#contact">Facebook</a>
            <a href="#contact">YouTube</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 MISHTI-SWEETS | Crafted with Tradition
      </div>
    </footer>
  );
}
