import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const sweets = [
  { name: "Kaju Katli", category: "Royal Cashew Delight", image: "/images/kaju-katli.jpg" },
  { name: "Motichoor Ladoo", category: "Traditional Favourite", image: "/images/motichoor-ladoo.jpg" },
  { name: "Gulab Jamun", category: "A Timeless Classic", image: "/images/gulab-jamun.jpg" },
  { name: "Rasgulla", category: "Bengal's Finest", image: "/images/rasgulla.jpg" },
];

const categories = [
  { name: "Kaju Katli", image: "/images/.jpeg" },
  { name: "Mysore Pak", image: "/images/milk-sweets.jpg" },
  { name: "Rasgulla", image: "/images/bengali-sweets.jpg" },
  { name: "Besan Ladoo", image: "/images/ladoo.jpg" },
  { name: "Ghevar", image: "/images/gift-box.jpg" },
];

function Home() {
  return (
    <main className="mishti-home page-enter">
      <div className="announcement">
        ✧ A SWEET TRADITION, CARRIED THROUGH GENERATIONS ✧
      </div>

      <Navbar />

      <section className="hero-section">
        <img src="/images/image.png" alt="Royal Indian sweets shop" className="hero-bg" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="hero-content">
          <span className="eyebrow">A TASTE OF TIMELESS INDIA</span>
          <h1>Every Sweet Carries<br />A Story</h1>
          <p>Discover the timeless flavours of Indian traditions, crafted to bring back the sweetness of yesterday.</p>
          <Link to="/sweets" className="primary-btn">EXPLORE SWEETS <span>→</span></Link>
        </div>
      </section>

      <section className="sweets-section" id="sweets">
        <div className="section-heading">
          <span>── ✧ ──</span>
          <p>A COLLECTION OF TRADITION</p>
          <h2>Our Beloved Mithai</h2>
          <p>Some memories never fade, and some flavours stay in our hearts forever. 
            From childhood celebrations to family gatherings, mithai has always been a little piece of happiness. 
            Every bite carries love, tradition, and togetherness. 
            At Mishti Sweets, we don't just make sweets; we create memories that last generations.</p>
            <p>Remember those little moments? Sneaking a ladoo from the kitchen, 
                sharing rasmalai with siblings, and bringing home a box of mithai for someone special. 
                These aren't just sweet treats; they are emotions wrapped in tradition.
 Because some happiness is best expressed with a box of mithai. And that love never gets old.</p>
          <span>── ✧ ──</span>
        </div>
        <div className="sweets-grid">
          {sweets.map((sweet) => (
            <Link to="/sweets" className="sweet-card" key={sweet.name}>
              <div className="sweet-image">
                <img src={sweet.image} alt={sweet.name} />
                <div
                  className={`image-overlay ${
                    sweet.name === "Gulab Jamun" ? "gulab-overlay" : ""
                  }`}
                >
                  Discover More ↗
                </div>
              </div>
              <h3>{sweet.name}</h3>
              <p>{sweet.category}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="heritage-section" id="heritage">
        <div className="heritage-image">
          <img src="/images/heritage.jpg" alt="Indian family sharing traditional sweets" />
        </div>
        <div className="heritage-content">
          <h2>Some Memories Never Fade.</h2>
          <p>Born from India's rich culinary heritage, MISHTI-SWEETS brings you the authentic taste of tradition, love and celebration.</p>
          <p>Born from India's rich culinary heritage, MISHTI-SWEETS celebrates the timeless beauty of traditional Indian sweets.
             Inspired by generations of authentic recipes, we bring together the finest ingredients, delicate flavours, and the warmth of homemade sweetness. 
             Every creation reflects our love for tradition and passion for perfection, offering a taste that feels both familiar and unforgettable. 
             From joyful festivals and grand celebrations to simple family moments, our sweets make every occasion a little more special. 
             We believe sweets are not just desserts; they are memories, emotions, and expressions of love shared with the people who matter most. 
             At MISHTI-SWEETS, every bite carries a story, 
            every flavour holds a tradition, and every moment deserves a little sweetness.</p>
          <a href="/about" className="primary-btn">KNOW OUR STORY →</a>
        </div>
      </section>

      <section className="categories-section" id="categories">
        <div className="section-heading">
          <span>── ✧ ──</span>
          <h2>Explore Categories</h2>
          <span>── ✧ ──</span>
        </div>
        <div className="categories-grid">
          {categories.map((category) => (
            <Link to="/categories" className="category-card" key={category.name}>
              <div className="category-image">
                <img src={category.image} alt={category.name} />
              </div>
              <h3>{category.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <div className="testimonial-image">
          <img src="/images/r1.png" alt="Traditional Indian sweets" />
        </div>
        <div className="testimonial-panel">
          <div className="section-heading">
            <span>── ✧ ──</span>
            <h2>What Our Customers Say</h2>
            <h5 classname ="section-heading__sub"> स्वाद की वो विरासत, जो सदियों से चली आई है </h5>
            <p>"हर मिठाई में बसी है एक पुरानी दास्तान, हर स्वाद में छिपा है अपनों का सम्मान। वो गुज़रे ज़माने की महक, वो बचपन के मीठे पल, 
              आज भी हमारी मिठाइयों में जीवित हैं। क्योंकि मिठास केवल स्वाद नहीं, यह हमारी तहज़ीब, परंपरा और प्रेम की पहचान है।"</p>
                
                  <p>  — एक मीठी याद, एक शाही एहसास।</p>
            
          </div>
          <div className="testimonial-content">
            <div>
              <p className="testimonial-quote">"Mishti-Sweets brings back childhood memories! The taste is simply divine."</p>
              <h4>— Gaurav Bora</h4>
              <div className="testimonial-dots">● ● ●</div>
                <span>── ✧ ──</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default Home;