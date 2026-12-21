
import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "./Sweets.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const sweets = [
  {
    id: 1,
    name: "Kaju Katli",
    category: "Royal",
    description: "A timeless delicacy crafted with premium cashews.",
    price: 450,
    image: "/images/kaju-katli.jpg",
    tag: "Bestseller",
  },
  {
    id: 2,
    name: "Motichoor Ladoo",
    category: "Traditional",
    description: "Tiny golden pearls blended into festive perfection.",
    price: 380,
    image: "/images/motichoor-ladoo.jpg",
    tag: "Traditional Favourite",
  },
  {
    id: 3,
    name: "Gulab Jamun",
    category: "Traditional",
    description: "Soft, rich dumplings soaked in fragrant sugar syrup.",
    price: 320,
    image: "/images/gulab-jamun.jpg",
    tag: "Customer Favourite",
  },
  {
    id: 4,
    name: "Jalebi",
    category: "Traditional",
    description: "Golden spirals with a crisp bite and sweet centre.",
    price: 280,
    image: "/images/jalebi.jpg",
    tag: "Freshly Made",
  },
  {
    id: 5,
    name: "Kesar Peda",
    category: "Royal",
    description: "A rich milk delicacy infused with aromatic saffron.",
    price: 420,
    image: "/images/kesar-peda.jpg",
    tag: "Royal Selection",
  },
  {
    id: 6,
    name: "Rasgulla",
    category: "Bengali",
    description: "Delicate, spongy delights soaked in light sugar syrup.",
    price: 300,
    image: "/images/rasgulla.jpg",
    tag: "Bengali Classic",
  },
];

const categories = ["All Sweets", "Royal", "Traditional", "Bengali"];

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}

function Sweets() {
  const [searchParams] = useSearchParams();

  const requestedCategory = searchParams.get("category");
  const requestedSearch = (searchParams.get("search") || "").trim();

  const [activeCategory, setActiveCategory] = useState(() =>
    categories.includes(requestedCategory)
      ? requestedCategory
      : "All Sweets"
  );

  // CART: Load saved items
  const [cart, setCart] = useState(() =>
    readStorage("mishtiCart")
  );

  // WISHLIST: Load saved items
  const [wishlist, setWishlist] = useState(() =>
    readStorage("mishtiWishlist")
  );

  const [notice, setNotice] = useState("");

  const filteredSweets = sweets.filter((sweet) => {
    const matchesCategory =
      activeCategory === "All Sweets" ||
      sweet.category === activeCategory;
    const searchableText =
      `${sweet.name} ${sweet.category} ${sweet.description} ${sweet.tag}`.toLowerCase();
    return (
      matchesCategory &&
      (!requestedSearch ||
        searchableText.includes(requestedSearch.toLowerCase()))
    );
  });

  // ADD TO CART
  const addToCart = (sweet) => {
    const existingItem = cart.find(
      (item) => item.id === sweet.id
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((item) =>
        item.id === sweet.id
          ? {
              ...item,
              quantity: (item.quantity || 1) + 1,
            }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        { ...sweet, quantity: 1 },
      ];
    }

    setCart(updatedCart);

    localStorage.setItem(
      "mishtiCart",
      JSON.stringify(updatedCart)
    );

    setNotice(`${sweet.name} added to your cart!`);

    setTimeout(() => setNotice(""), 2500);
  };

  // ADD / REMOVE WISHLIST
  const toggleWishlist = (sweet) => {
    const alreadySaved = wishlist.some(
      (item) => item.id === sweet.id
    );

    const updatedWishlist = alreadySaved
      ? wishlist.filter((item) => item.id !== sweet.id)
      : [...wishlist, sweet];

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "mishtiWishlist",
      JSON.stringify(updatedWishlist)
    );

    setNotice(
      alreadySaved
        ? `${sweet.name} removed from wishlist`
        : `${sweet.name} added to wishlist!`
    );

    setTimeout(() => setNotice(""), 2500);
  };

  // TOTAL CART QUANTITY
  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <main className="sweets-page page-enter">
      <Navbar />

      {/* HERO SECTION */}
      <section className="sweets-hero">
        <div className="sweets-hero-overlay"></div>

        <div className="sweets-hero-content">
          <span className="sweets-eyebrow">
            THE ART OF INDIAN CONFECTIONERY
          </span>

          <h1>
            A World of
            <br />
            <em>Indian Mithai</em>
          </h1>

          <p>
            Every sweet has a story. Every flavour holds a memory.
            Discover the timeless treasures of Indian tradition.
          </p>

          <a href="#sweet-collection" className="sweets-hero-button">
            EXPLORE COLLECTION <span>↗</span>
          </a>
        </div>

        <div className="hero-side-text">
          A TASTE OF HERITAGE
        </div>
      </section>

      {/* COLLECTION INTRO */}
      <section className="collection-intro" id="sweet-collection">
        <span className="section-kicker">
          CURATED WITH LOVE
        </span>

        <h2>
          Our Signature <em>Collection</em>
        </h2>

        <p>
          From royal kitchens to your celebrations, discover sweets
          made to make every moment special.
        </p>
      </section>

      {/* SWEET CATALOG */}
      <section className="sweet-catalog">

        <div className="catalog-top">

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category
                    ? "filter active"
                    : "filter"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* CART AND WISHLIST LINKS */}
          <div className="catalog-actions">

            <div className="cart-count">
              <span>YOUR SELECTION</span>
              <strong>
                {cartCount.toString().padStart(2, "0")}
              </strong>
            </div>

            <Link to="/cart" className="cart-nav-link">
              🛒 CART
              <span>{cartCount}</span>
            </Link>

            <Link to="/wishlist" className="wishlist-nav">
              ♡ WISHLIST
              <span>{wishlist.length}</span>
            </Link>

          </div>
        </div>

        {/* SWEET CARDS */}
        <div className="sweet-grid">

          {filteredSweets.map((sweet, index) => {
            const isWishlisted = wishlist.some(
              (item) => item.id === sweet.id
            );

            return (
              <article className="sweet-card" key={sweet.id}>

                <div className="sweet-image-wrap">

                  <img src={sweet.image} alt={sweet.name} />

                  <span className="sweet-tag">
                    {sweet.tag}
                  </span>

                  <span className="sweet-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* WISHLIST BUTTON */}
                  <button
                    className={`sweet-wishlist-btn ${
                      isWishlisted ? "wishlisted" : ""
                    }`}
                    onClick={() => toggleWishlist(sweet)}
                    aria-label={
                      isWishlisted
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                    title={
                      isWishlisted
                        ? "Remove from wishlist"
                        : "Add to wishlist"
                    }
                  >
                    {isWishlisted ? "♥" : "♡"}
                  </button>

                </div>

                <div className="sweet-card-info">

                  <div className="sweet-card-heading">

                    <div>
                      <span className="sweet-category">
                        {sweet.category}
                      </span>

                      <h3>{sweet.name}</h3>
                    </div>

                    <span className="sweet-price">
                      ₹{sweet.price}
                      <small> / 500g</small>
                    </span>

                  </div>

                  <p>{sweet.description}</p>

                  {/* ADD TO CART */}
                  <button
                    className="add-sweet-button"
                    onClick={() => addToCart(sweet)}
                  >
                    ADD TO CART <span>+</span>
                  </button>

                </div>

              </article>
            );
          })}

        </div>

        {filteredSweets.length === 0 && (
          <p className="empty-sweets">
            No sweets found in this category.
          </p>
        )}

      </section>

      {/* HERITAGE SECTION */}
      <section className="sweets-heritage">

        <div className="heritage-image">
          <img
            src="/images/heritage.jpg"
            alt="Indian royal palace heritage"
          />
        </div>

        <div className="heritage-content">

          <span className="section-kicker">
            MORE THAN JUST A SWEET
          </span>

          <h2>
            A Legacy Wrapped
            <br />
            in <em>Every Bite</em>
          </h2>

          <p>
            Inspired by generations of Indian culinary traditions,
            our collection celebrates the flavours, craftsmanship
            and stories that make every mithai unforgettable.
          </p>

          <Link to="/about" className="heritage-link">
            DISCOVER OUR STORY ↗
          </Link>

        </div>

      </section>

      {/* BOTTOM SECTION */}
      <section className="sweets-bottom">
        <span>MADE WITH TRADITION. SERVED WITH LOVE.</span>

        <h2>
          Sweetness worth <em>remembering.</em>
        </h2>
      </section>

      {/* NOTIFICATION */}
      {notice && (
        <div className="cart-notice">
          {notice}
        </div>
      )}

      <Footer />

    </main>
  );
}

export default Sweets;
