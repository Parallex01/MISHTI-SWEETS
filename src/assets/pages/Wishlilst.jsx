
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Wishlilst.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const STORAGE_KEY = "mishtiWishlist";

function Wishlist() {
  const [wishlist, setWishlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const removeItem = (id) => {
    const updatedWishlist = wishlist.filter(
      (item) => item.id !== id
    );

    setWishlist(updatedWishlist);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedWishlist)
    );
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <main className="wishlist-page page-enter">
      <Navbar />
      <section className="wishlist-hero">
        <span className="wishlist-eyebrow">
          A COLLECTION OF YOUR FAVOURITES
        </span>
        <h1>Your Sweet Wishlist</h1>
        <p>
          A little place for all the mithai that has your heart.
        </p>
        <div className="wishlist-ornament">✦ ❖ ✦</div>
      </section>

      <section className="wishlist-content">
        <div className="wishlist-heading">
          <div>
            <span className="wishlist-small-title">SAVED WITH LOVE</span>
            <h2>Your Favourite Mithai</h2>
            <p>
              {wishlist.length} {wishlist.length === 1 ? "sweet" : "sweets"} saved
            </p>
          </div>

          {wishlist.length > 0 && (
            <button
              className="clear-wishlist"
              onClick={clearWishlist}
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <div className="empty-heart">♡</div>
            <h2>Your wishlist is waiting for sweetness!</h2>
            <p>
              You haven't saved any mithai yet. Explore our collection
              and add your favourites here.
            </p>
            <Link to="/sweets" className="wishlist-shop-btn">
              Explore Mithai <span>→</span>
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((sweet) => (
              <article className="wishlist-card" key={sweet.id}>
                <div className="wishlist-image">
                  <img
                    src={sweet.image}
                    alt={sweet.name}
                    onError={(e) => {
                      e.currentTarget.src =
                        "/images/story-hero.jpg";
                    }}
                  />
                  <button
                    className="remove-heart"
                    onClick={() => removeItem(sweet.id)}
                    aria-label={`Remove ${sweet.name} from wishlist`}
                    title="Remove from wishlist"
                  >
                    ♥
                  </button>
                </div>

                <div className="wishlist-card-info">
                  <span className="wishlist-card-label">
                    HANDCRAFTED WITH LOVE
                  </span>
                  <h3>{sweet.name}</h3>
                  <p>{sweet.description || "A delightful traditional mithai."}</p>

                  <div className="wishlist-card-bottom">
                    <strong>
                      {sweet.price
                        ? `₹${sweet.price}`
                        : "Price on request"}
                    </strong>
                    <Link to="/sweets">Explore →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="wishlist-quote">
        <span>✦</span>
        <h2>Every Sweet Has a Story.</h2>
        <p>Make room for the flavours you love.</p>
      </section>
      <Footer />
    </main>
  );
}

export default Wishlist;
