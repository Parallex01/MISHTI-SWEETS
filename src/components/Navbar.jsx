import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(document.documentElement.scrollTop > 20 || window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchText.trim();
    navigate(query ? `/sweets?search=${encodeURIComponent(query)}` : "/sweets");
  };

  return (
    <header className={`mishti-navbar${isScrolled ? " is-scrolled" : ""}`}>
      <Link to="/" className="brand">
        <span className="brand-symbol">❋</span>
        <div>
          <h2>MISHTI-SWEETS</h2>
          <small>A LEGACY OF INDIAN SWEETNESS</small>
        </div>
      </Link>

      <nav className="nav-links" aria-label="Main navigation">
        <Link to="/about">Our Story</Link>
        <Link to="/sweets">Sweets</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="nav-icons">
        <button
          type="button"
          className="nav-search-button"
          aria-label="Search sweets"
          aria-expanded={searchOpen}
          onClick={() => setSearchOpen((open) => !open)}
        >
          ⌕
        </button>
        <Link to="/wishlist" aria-label="Wishlist">♡</Link>
        <Link to="/cart" aria-label="Cart">♧</Link>
      </div>

      {searchOpen && (
        <form className="navbar-search" onSubmit={submitSearch} role="search">
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search mithai..."
            aria-label="Search mithai"
            autoFocus
          />
          <button type="submit">Search</button>
        </form>
      )}
    </header>
  );
}
