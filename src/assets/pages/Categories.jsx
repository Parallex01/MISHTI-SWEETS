
import React from "react";
import { Link } from "react-router-dom";
import "./Categories.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const categories = [
  {
    number: "01",
    name: "Royal Delights",
    subtitle: "THE ART OF ROYAL INDULGENCE",
    description:
      "Discover luxurious mithai inspired by the richness of royal Indian kitchens.",
    image: "/images/kaju-katli.jpg",
    count: "Premium selection",
    filter: "Royal",
  },
  {
    number: "02",
    name: "Traditional Favourites",
    subtitle: "TIMELESS IN EVERY BITE",
    description:
      "Celebrate the recipes and flavours passed down through generations.",
    image: "/images/motichoor-ladoo.jpg",
    count: "Classic collection",
    filter: "Traditional",
  },
  {
    number: "03",
    name: "Bengali Specials",
    subtitle: "A SWEET BENGALI HERITAGE",
    description:
      "Explore delicate, milk-based creations from the heart of Bengal.",
    image: "/images/rasgulla.jpg",
    count: "Regional collection",
    filter: "Bengali",
  },
  {
    number: "04",
    name: "Explore All Mithai",
    subtitle: "A WORLD OF SWEETNESS",
    description:
      "Find your favourite flavours in our complete signature collection.",
    image: "/images/kesar-peda.jpg",
    count: "Full collection",
    filter: "All Sweets",
  },
];

function Categories() {
  return (
    <main className="categories-page page-enter">
      <Navbar />
      <section className="categories-hero">
        <div className="categories-hero-shade"></div>

        <div className="categories-hero-content">
          <span>DISCOVER THE ART OF INDIAN MITHAI</span>
          <h1>
            A Collection of
            <br />
            <em>Sweet Traditions</em>
          </h1>
          <p>
            From royal delicacies to regional treasures,
            discover a world shaped by flavour, culture and heritage.
          </p>
          <a href="#category-list" className="categories-hero-link">
            EXPLORE CATEGORIES <span>↓</span>
          </a>
        </div>

        <div className="categories-vertical-text">
          THE SWEETNESS OF INDIA
        </div>
      </section>

      <section className="categories-showcase" id="category-list">
        <div className="categories-heading">
          <span>CURATED FOR EVERY OCCASION</span>
          <h2>
            Find Your <em>Favourite</em>
          </h2>
          <p>
            Every category carries its own character and unforgettable taste.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <article className="category-card" key={category.number}>
              <div className="category-photo">
                <img src={category.image} alt={category.name} />
                <span className="category-number">{category.number}</span>
                <span className="category-photo-label">{category.count}</span>
              </div>

              <div className="category-details">
                <span className="category-subtitle">{category.subtitle}</span>
                <h3>{category.name}</h3>
                <p>{category.description}</p>

                <Link
                  to={
                    category.filter === "All Sweets"
                      ? "/sweets"
                      : `/sweets?category=${encodeURIComponent(category.filter)}`
                  }
                  className="category-explore"
                >
                  EXPLORE <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="categories-story">
        <div className="categories-story-image">
          <img
            src="/images/royal-palace.jpg"
            alt="Indian royal palace"
          />
        </div>

        <div className="categories-story-content">
          <span>ROOTED IN INDIAN HERITAGE</span>
          <h2>
            Different Flavours.
            <br />
            <em>One Sweet Legacy.</em>
          </h2>
          <p>
            Indian mithai is more than a dessert. It is a celebration
            of festivals, family traditions, craftsmanship and memories.
            Each creation carries a story worth sharing.
          </p>
          <Link to="/about">READ OUR STORY ↗</Link>
        </div>
      </section>

      <section className="categories-footer">
        <span>MADE FOR MOMENTS THAT MATTER</span>
        <h2>
          Which sweet will
          <br />
          become your <em>favourite?</em>
        </h2>
        <p>Every sweet carries a story, but some carry a forgotten pain.
             Behind every delicate bite lies a tale of lost traditions, silent kitchens,
              and memories that time could never erase. Perhaps your favourite sweet isn't just a dessert;
             it's a beautiful reminder of something precious we can never get back.</p>
        <Link to="/sweets">DISCOVER ALL SWEETS ↗</Link>
      </section>
      <Footer />
    </main>
  );
}

export default Categories;
