
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Cart.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const STORAGE_KEY = "mishtiCart";

function Cart() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedCart)
    );
  };

  const increaseQuantity = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
    saveCart(updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    saveCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    saveCart([]);
  };

  const totalItems = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  return (
    <main className="cart-page page-enter">
      <Navbar />
      <section className="cart-hero">
        <span className="cart-eyebrow">
          A LITTLE BOX FULL OF HAPPINESS
        </span>
        <h1>Your Sweet Cart</h1>
        <p>Every celebration begins with something sweet.</p>
        <div className="cart-ornament">✦ ❖ ✦</div>
      </section>

      <section className="cart-content">
        <div className="cart-page-heading">
          <div>
            <span className="cart-small-title">YOUR SELECTION</span>
            <h2>Selected with Love</h2>
            <p>{totalItems} items in your cart</p>
          </div>

          {cart.length > 0 && (
            <button className="cart-clear-btn" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">♧</div>
            <h2>Your cart is waiting for sweetness!</h2>
            <p>
              You haven't added any mithai yet. Explore our collection
              and bring home your favourite flavours.
            </p>
            <Link to="/sweets" className="cart-shop-btn">
              EXPLORE MITHAI <span>→</span>
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-details">
                    <span>{item.category || "TRADITIONAL MITHAI"}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <strong>₹{item.price} / 500g</strong>

                    <div className="cart-item-actions">
                      <div className="quantity-control">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{item.quantity || 1}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="cart-remove-btn"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    ₹{item.price * (item.quantity || 1)}
                  </div>
                </article>
              ))}

              <Link to="/sweets" className="continue-shopping">
                ← Continue Shopping
              </Link>
            </div>

            <aside className="cart-summary">
              <span className="cart-small-title">YOUR ORDER</span>
              <h3>Order Summary</h3>

              <div className="summary-row">
                <span>Total Items</span>
                <strong>{totalItems}</strong>
              </div>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery</span>
                <strong>Calculated at checkout</strong>
              </div>

              <div className="summary-total">
                <span>Total Amount</span>
                <strong>₹{subtotal}</strong>
              </div>

              <button
                className="checkout-btn"
                onClick={() =>
                  alert("Checkout will be available soon!")
                }
              >
                PROCEED TO CHECKOUT →
              </button>

              <p className="cart-note">
                Crafted with care. Packed with love.
              </p>
            </aside>
          </div>
        )}
      </section>

      <section className="cart-footer-quote">
        <span>✦</span>
        <h2>Good Things Come in Sweet Boxes.</h2>
        <p>Celebrate every little moment with Mishti.</p>
      </section>
      <Footer />
    </main>
  );
}

export default Cart;
