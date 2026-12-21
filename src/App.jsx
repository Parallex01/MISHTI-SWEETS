
import React, { useEffect } from "react";
import {
  Navigate,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Home from "./assets/pages/Home";
import About from "./assets/components/About";
import Sweets from "./assets/pages/Sweets";
import Categories from "./assets/pages/Categories";
import Contact from "./assets/pages/Contact";
import Wishlist from "./assets/pages/Wishlilst";
import Cart from "./assets/pages/Cart";

// Scroll to top whenever page changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    let observer;
    const frame = window.requestAnimationFrame(() => {
      const sections = document.querySelectorAll("main section");
      sections.forEach((section) => section.classList.add("section-reveal"));

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      sections.forEach((section) => observer.observe(section));
    });

    return () => {
      window.cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* About / Our Story Page */}
        <Route path="/about" element={<About />} />

        {/* Sweets Collection Page */}
        <Route path="/sweets" element={<Sweets />} />
        <Route path="/shop" element={<Navigate to="/sweets" replace />} />

        {/* Categories Page */}
        <Route path="/categories" element={<Categories />} />

        {/* Contact Page */}
        <Route path="/contact" element={<Contact />} />

        {/* Wishlist Page */}
        <Route path="/wishlist" element={<Wishlist />} />

        {/* Cart Page */}
        <Route path="/cart" element={<Cart />} />

        {/* Redirect Unknown Routes */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
