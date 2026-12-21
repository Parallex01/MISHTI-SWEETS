
import React, { useState } from "react";
import "./About.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const mithaiStories = [
  {
    name: "Kaju Katli",
    subtitle: "The Diamond of Royal Kitchens",
    image: "/images/kaju-katli.jpg",
    period: "A Royal-Inspired Tale",
    description:
      "In our imagined royal kitchen, a master halwai prepares a delicate silver-like sweet for a king's most special celebration. Its diamond shape represents prosperity, elegance and the precious moments shared with family.",
    ingredients: [
      "Cashew nuts",
      "Sugar",
      "Water",
      "Cardamom",
      "Ghee",
      "Edible silver leaf (optional)"
    ],
    taste: "Rich, smooth, delicate and mildly sweet.",
    tradition:
      "A popular Indian festive sweet, especially associated with celebrations and gifting.",
    quote: "A little diamond, made to celebrate life's sweetest moments."
  },
  {
    name: "Motichoor Ladoo",
    subtitle: "The Golden Offering",
    image: "/images/motichoor-ladoo.jpg",
    period: "A Royal-Inspired Tale",
    description:
      "Legend-inspired storytelling takes us to a grand palace celebration. Golden boondi pearls are brought together by the royal halwai, creating a sweet that symbolizes happiness, unity and abundance.",
    ingredients: [
      "Gram flour (besan)",
      "Sugar",
      "Water",
      "Ghee",
      "Cardamom",
      "Saffron",
      "Melon seeds"
    ],
    taste: "Soft, fragrant, rich and beautifully aromatic.",
    tradition:
      "Often prepared for weddings, festivals, religious occasions and celebrations.",
    quote: "Like a thousand golden pearls, every moment becomes precious."
  },
  {
    name: "Gulab Jamun",
    subtitle: "The Sweetness of Celebration",
    image: "/images/gulab-jamun.jpg",
    period: "A Royal-Inspired Tale",
    description:
      "Imagine a palace courtyard filled with music and celebration. The royal kitchen serves warm golden dumplings soaked in fragrant syrup. Their sweetness becomes a symbol of hospitality and togetherness.",
    ingredients: [
      "Khoya (mawa)",
      "Flour",
      "Milk",
      "Sugar",
      "Water",
      "Cardamom",
      "Rose water"
    ],
    taste: "Soft, warm, syrupy and rich.",
    tradition:
      "A much-loved dessert served at weddings, festivals and family gatherings.",
    quote: "Some celebrations are remembered by their sweetness."
  },
  {
    name: "Jalebi",
    subtitle: "The Golden Spiral",
    image: "/images/motichoor-ladoo.jpg",
    period: "A Royal-Inspired Tale",
    description:
      "Our imagined royal bazaar awakens at sunrise. A halwai creates golden spirals in hot oil and dips them into fragrant syrup. The sound of the bustling market and the sweetness of jalebi become part of the city's morning ritual.",
    ingredients: [
      "All-purpose flour",
      "Yogurt",
      "Water",
      "Sugar",
      "Saffron",
      "Cardamom",
      "Ghee or oil"
    ],
    taste: "Crispy outside, juicy inside and wonderfully sweet.",
    tradition:
      "A beloved Indian sweet enjoyed during festivals and traditional breakfasts.",
    quote: "Every golden spiral holds a little joy."
  },
  {
    name: "Kesar Peda",
    subtitle: "The Saffron Treasure",
    image: "/images/kaju-katli.jpg",
    period: "A Royal-Inspired Tale",
    description:
      "Picture a royal gathering where saffron is treasured for its fragrance and colour. The palace halwai combines rich milk solids with delicate spices to create a small but luxurious offering.",
    ingredients: [
      "Khoya (mawa)",
      "Sugar",
      "Saffron",
      "Cardamom",
      "Milk",
      "Pistachios"
    ],
    taste: "Creamy, milky, aromatic and delicately sweet.",
    tradition:
      "Popular in festive offerings, temple celebrations and traditional gifting.",
    quote: "A touch of saffron, a timeless expression of elegance."
  },
  {
    name: "Rasgulla",
    subtitle: "The Pearl of Bengal",
    image: "/images/rasgulla.jpg",
    period: "A Royal-Inspired Tale",
    description:
      "Our story travels to Bengal, where skilled sweet makers transform fresh chhena into delicate round pearls. Simmered in light sugar syrup, they become a celebration of simplicity and craftsmanship.",
    ingredients: [
      "Fresh chhena",
      "Sugar",
      "Water",
      "Lemon juice",
      "Cardamom"
    ],
    taste: "Light, spongy, juicy and refreshing.",
    tradition:
      "A celebrated Bengali sweet, enjoyed at festivals and special occasions.",
    quote: "True sweetness does not need extravagance."
  }
];

const heritageHighlights = [
  {
    title: "Kaju Katli",
    description: "A royal favourite, with a rich heritage.",
    image: "/images/kaju-katli.jpg"
  },
  {
    title: "Motichoor Ladoo",
    description: "A festive delight, for every celebration.",
    image: "/images/motichoor-ladoo.jpg"
  },
  {
    title: "Gulab Jamun",
    description: "A timeless classic, with a royal touch.",
    image: "/images/gulab-jamun.jpg"
  },
  {
    title: "Jalebi",
    description: "A traditional sweet, for happy moments.",
    image: "/images/motichoor-ladoo.jpg"
  },
  {
    title: "Kesar Peda",
    description: "A royal blend of tradition and taste.",
    image: "/images/kaju-katli.jpg"
  },
  {
    title: "Rasgulla",
    description: "A Bengali treasure, loved across India.",
    image: "/images/rasgulla.jpg"
  }
];

export default function About() {
  const [pageIndex, setPageIndex] = useState(0);
  const [turnDirection, setTurnDirection] = useState("next");
  const [isFlipping, setIsFlipping] = useState(false);

  const currentStory = mithaiStories[pageIndex];

  const changePage = (direction) => {
    if (isFlipping) return;

    if (direction === "next" && pageIndex === mithaiStories.length - 1) {
      return;
    }

    if (direction === "prev" && pageIndex === 0) {
      return;
    }

    setTurnDirection(direction);
    setIsFlipping(true);

    const pageTurnSound = new Audio("/sound/pageturn.mp3");
    pageTurnSound.volume = 0.55;
    pageTurnSound.currentTime = 0;
    pageTurnSound.play().catch(() => {});
  };

  const finishFlip = () => {
    if (!isFlipping) return;

    setPageIndex((current) =>
      turnDirection === "next"
        ? Math.min(current + 1, mithaiStories.length - 1)
        : Math.max(current - 1, 0)
    );

    setIsFlipping(false);
  };

  return (
    <main className="about-page page-enter">
      <div className="announcement">
        ✧ A SWEET TRADITION, CARRIED THROUGH GENERATIONS ✧
      </div>

      <Navbar />

      {/* HERO */}
      <section className="story-hero">
        <div className="story-hero-overlay"></div>

        <div className="story-hero-content">
          <span>THE SOUL OF INDIAN SWEETNESS</span>
          <h1>Our Story</h1>
          <p>
             मिष्टी सिर्फ़ मिठाइयों का नाम नहीं, बल्कि पीढ़ियों से चला आ रहा मिठास का एक शाही सफ़र है। हमारी हर मिठाई में पुरखों
             की रिवायत, 
            शुद्धता की महक और पारंपरिक कारीगरी का अपनापन बसा है। वक़्त भले ही बदला हो, पर हर एक कौर में वही असली स्वाद और नज़ाकत 
            आज भी ज़िंदा है। बीते ज़माने की यादों से लेकर आज के हर जश्न तक—मिष्टी हर ख़ुशी को शाही मिठास और अपनों की मुस्कान से सजाती है।
            <br />
            शुद्धता की महक और पारंपरिक कारीगरी का अपनापन बसा है। वक़्त भले ही बदला हो, पर हर एक कौर में वही असली स्वाद और नज़ाकत 
            आज भी ज़िंदा है। बीते ज़माने की यादों से लेकर आज के हर जश्न तक—मिष्टी हर ख़ुशी को शाही मिठास और अपनों की मुस्कान से सजाती है।
          </p>
          
        </div>
      </section>

      {/* LEGACY */}
      <section className="legacy-section">
        <div className="legacy-image">
          <img
            src="/images/heritage.jpg"
            alt="Traditional Mishti Sweets heritage shop"
          />
          <div className="image-frame"></div>
        </div>

        <div className="legacy-content">
          <span className="story-label">A LEGACY OF SWEETNESS</span>
          <h2>A Sweet Legacy</h2>

          <p>
            In the heart of India, sweets have always been more
            than just a treat — they are a symbol of love,
            celebration and togetherness.
          </p>

          <p>
            MISHTI-SWEETS celebrates this timeless tradition,
            inspired by the warmth of Indian homes, the grandeur
            of royal kitchens and the joy of festivals.
          </p>

          <p>
            For generations, skilled halwais have transformed
            simple ingredients into unforgettable creations,
            preserving the art of traditional Indian mithai.
          </p>

          <p className="legacy-signature">
            Because for us, every sweet tells a story.
          </p>

          <div className="story-ornament">── ✧ ──</div>
        </div>
      </section>

      {/* MITHAI COLLECTION */}
      <section className="heritage-mithai-section">
        <div className="story-section-title">
          <span>── ✧ ──</span>
          <h2>The Heritage of Our Mithai</h2>
          <span>── ✧ ──</span>
          <p>
            Six timeless creations. Six beautiful tales.
          </p>
        </div>

        <div className="heritage-mithai-grid">
          {heritageHighlights.map((mithai, index) => (
            <button
              className="heritage-mithai-card"
              key={mithai.title}
              onClick={() => {
                setPageIndex(index);
                document.getElementById("royal-storybook")?.scrollIntoView({
                  behavior: "smooth"
                });
              }}
            >
              <div className="heritage-mithai-image">
                <img src={mithai.image} alt={mithai.title} />
              </div>

              <h3>{mithai.title}</h3>
              <p>{mithai.description}</p>
              <span>READ THE TALE ↗</span>
            </button>
          ))}
        </div>
      </section>

      {/* ROYAL STORYBOOK */}
      <section className="storybook-section" id="royal-storybook">

        <div className="storybook-heading">
          <span>THE ROYAL ARCHIVES</span>
          <h2>Stories Written in Sweetness</h2>
          <p>
            Turn the pages of our heritage and discover the
            stories behind India's beloved mithai.
          </p>
          <div className="story-ornament">✧ ❋ ✧</div>
        </div>

        <div className="storybook">
          <div className="book-spine"></div>

          <div className="book-cover-decoration">
            <span>✧ THE ART OF INDIAN MITHAI ✧</span>
          </div>

          <div
            className={`book-page ${
              isFlipping ? `page-flip-${turnDirection}` : ""
            }`}
            onAnimationEnd={finishFlip}
            key={`${pageIndex}-${turnDirection}`}
          >
            <div className="page-wave" aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => (
                <span key={index} style={{ "--wave-index": index }} />
              ))}
            </div>
            <div className="book-page-inner">

              <div className="book-page-left">
                <span className="page-number">
                  CHAPTER {String(pageIndex + 1).padStart(2, "0")}
                </span>

                <div className="book-mithai-image">
                  <img
                    src={currentStory.image}
                    alt={currentStory.name}
                  />
                </div>

                <span className="book-image-caption">
                  A CREATION OF INDIAN SWEETNESS
                </span>

                <div className="book-left-quote">
                  “{currentStory.quote}”
                </div>

                <div className="page-flower">❋</div>
              </div>

              <div className="book-page-right">
                <span className="story-label">
                  {currentStory.period}
                </span>

                <h2>{currentStory.name}</h2>

                <h3>{currentStory.subtitle}</h3>

                <div className="book-divider">✧ ─── ❋ ─── ✧</div>

                <h4>THE TALE BEHIND THE TASTE</h4>

                <p className="book-story-description">
                  {currentStory.description}
                </p>

                <div className="book-divider">✧</div>

                <h4>THE ROYAL RECIPE</h4>

                <ul className="ingredient-list">
                  {currentStory.ingredients.map((ingredient) => (
                    <li key={ingredient}>{ingredient}</li>
                  ))}
                </ul>

                <div className="book-taste">
                  <strong>THE TASTE</strong>
                  <p>{currentStory.taste}</p>
                </div>

                <div className="book-tradition">
                  <strong>OUR TRADITION</strong>
                  <p>{currentStory.tradition}</p>
                </div>

                <span className="page-number-bottom">
                  MISHTI-SWEETS • {pageIndex + 1}
                </span>
              </div>

            </div>
          </div>

          <div className="book-controls">
            <button
              onClick={() => changePage("prev")}
              disabled={pageIndex === 0 || isFlipping}
              aria-label="Previous page"
            >
              ← PREVIOUS
            </button>

            <div className="book-page-indicator">
              <span>{String(pageIndex + 1).padStart(2, "0")}</span>
              <div className="indicator-line"></div>
              <span>{String(mithaiStories.length).padStart(2, "0")}</span>
            </div>

            <button
              onClick={() => changePage("next")}
              disabled={
                pageIndex === mithaiStories.length - 1 || isFlipping
              }
              aria-label="Next page"
            >
              NEXT PAGE →
            </button>
          </div>

          <div className="storybook-footer">
            {pageIndex === mithaiStories.length - 1
              ? "THE END OF THE TALE • THE BEGINNING OF A TRADITION"
              : "TURN THE PAGE TO DISCOVER ANOTHER SWEET STORY"}
          </div>
        </div>

        <p className="storybook-note">
          * The royal kitchen narratives are creative, fictional
          interpretations inspired by Indian culinary heritage.
          Ingredients and traditions are presented as general
          descriptions; individual recipes may vary.
        </p>

      </section>

      {/* ROYAL QUOTE */}
      <section className="royal-quote-section">
        <div className="quote-decoration">❝</div>
        <p>
          Mithaas, jo sirf swaad nahi,
          <br />
          balki yaadon ka hissa ban jaaye.
        </p>
        <span>— THE PHILOSOPHY OF MISHTI-SWEETS —</span>
      </section>

      <Footer />

    </main>
  );
}
