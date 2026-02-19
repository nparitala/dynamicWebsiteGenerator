"use client";

import { CSSProperties, useMemo, useState } from "react";
import { EditorState } from "@/lib/types";

interface GeneratedWebsiteProps {
  state: EditorState;
}

interface CartLine {
  id: string;
  name: string;
  price: string;
  qty: number;
}

const testimonials = [
  "Absolutely transformed our walk-in and online bookings.",
  "The easiest website editor our team has ever used.",
  "Looks premium and converts better than our previous site."
];

const parsePrice = (value: string): number => {
  const numeric = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
};

export function GeneratedWebsite({ state }: GeneratedWebsiteProps) {
  const [cart, setCart] = useState<Record<string, number>>({});

  const enabledFeatures = state.features.filter((feature) => state.enabledFeatureMap[feature]);
  const isRestaurant = state.businessType === "restaurant";
  const isRetail = state.businessType === "retail";

  const retailItems = useMemo(() => {
    if (state.collectionItems.length > 0) return state.collectionItems;
    return state.galleryImages.map((image, idx) => ({
      id: `gallery-${idx}`,
      name: `Collection Item ${idx + 1}`,
      price: "$0",
      image
    }));
  }, [state.collectionItems, state.galleryImages]);

  const cartItems: CartLine[] = retailItems
    .filter((item) => (cart[item.id] ?? 0) > 0)
    .map((item) => ({ id: item.id, name: item.name, price: item.price, qty: cart[item.id] ?? 0 }));

  const cartTotalCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const cartTotalPrice = retailItems.reduce((sum, item) => sum + parsePrice(item.price) * (cart[item.id] ?? 0), 0);

  const onAddToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const onCheckout = () => {
    if (cartItems.length === 0) return;
    const params = new URLSearchParams();
    params.set("site", state.siteName);
    params.set("items", JSON.stringify(cartItems));
    window.location.href = `/checkout?${params.toString()}`;
  };

  return (
    <section
      className={`generated-site ${state.heroLayout} ${state.cardStyle} ${state.fontTheme}`}
      style={
        {
          ["--site-primary" as string]: state.primaryColor,
          ["--site-secondary" as string]: state.secondaryColor,
          ["--site-accent" as string]: state.accentColor
        } as CSSProperties
      }
    >
      <div className="site-announcement">{state.announcement}</div>

      <nav className="site-nav" aria-label="Generated site navigation">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
        {isRetail ? <a href="#collections">Collections</a> : null}
        {isRestaurant ? <a href="#menu">Menu</a> : null}
        {state.showGallery ? <a href="#gallery">Gallery</a> : null}
        {state.showTestimonials ? <a href="#testimonials">Reviews</a> : null}
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="site-hero" id="home">
        <div className="site-hero-copy">
          <p className="site-pill">{state.badge}</p>
          <h2>{state.siteName}</h2>
          <h3>{state.headline}</h3>
          <p>{state.description}</p>
          <p className="site-proof">{state.socialProof}</p>
          {isRetail ? (
            <a href="#collections" className="site-cta-link">
              {state.ctaText || "Explore Collections"}
            </a>
          ) : (
            <button type="button" className="site-cta">
              {state.ctaText}
            </button>
          )}
        </div>
        <div className="site-hero-media">
          <img src={state.heroImage} alt={state.siteName} loading="lazy" />
        </div>
      </div>

      {isRetail ? (
        <section className="site-collections" id="collections">
          <div className="collections-head">
            <h4>Collections</h4>
            <button type="button" className="cart-summary" onClick={onCheckout} disabled={cartItems.length === 0}>
              <span>{cartTotalCount} item(s)</span>
              <strong>${cartTotalPrice.toFixed(2)}</strong>
            </button>
          </div>
          <div className="collections-grid">
            {retailItems.map((item) => (
              <article key={item.id} className="collection-card">
                <img src={item.image} alt={item.name} loading="lazy" />
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.price}</p>
                  <button type="button" className="ghost-btn mini-btn" onClick={() => onAddToCart(item.id)}>
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="cart-items-panel">
            <h5>Cart Items</h5>
            {cartItems.length > 0 ? (
              <ul>
                {cartItems.map((item) => (
                  <li key={item.id}>
                    <span>{item.name}</span>
                    <span>
                      {item.qty} x {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No items in cart yet.</p>
            )}
          </div>
          <div className="checkout-row">
            <button type="button" className="primary-btn" onClick={onCheckout} disabled={cartItems.length === 0}>
              Proceed to Payment
            </button>
          </div>
        </section>
      ) : null}

      <div className="site-section-grid" id="features">
        <article className="site-block">
          <h4>What You Offer</h4>
          {enabledFeatures.length > 0 ? (
            <ul>
              {enabledFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          ) : (
            <p>Add at least one feature from the editor panel.</p>
          )}
        </article>

        <article className="site-block" id="about">
          <h4>About This Business</h4>
          <p>{state.note}</p>
        </article>

        <article className="site-block" id="contact">
          <h4>Contact</h4>
          <p>{state.phone}</p>
          <p>{state.contactEmail}</p>
          <p>{state.address}</p>
        </article>
      </div>

      {isRestaurant ? (
        <section className="site-menu" id="menu">
          <h4>Menu</h4>
          <div className="site-menu-grid">
            {state.menuItems.length > 0 ? (
              state.menuItems.map((item) => (
                <article key={item.id} className="menu-item">
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.description}</p>
                  </div>
                  <span>{item.price}</span>
                </article>
              ))
            ) : (
              <p>Add menu items in the editor.</p>
            )}
          </div>
        </section>
      ) : null}

      {state.showGallery ? (
        <section className="site-gallery" id="gallery">
          {state.galleryImages.map((image, idx) => (
            <img key={`${image}-${idx}`} src={image} alt={`${state.siteName} gallery ${idx + 1}`} loading="lazy" />
          ))}
        </section>
      ) : null}

      {state.showTestimonials ? (
        <section className="site-testimonials" id="testimonials">
          {testimonials.map((quote) => (
            <blockquote key={quote}>{quote}</blockquote>
          ))}
        </section>
      ) : null}
    </section>
  );
}
