import type { Metadata } from "next";
import { whatsappUrl } from "@/lib/contact-channels";

export const metadata: Metadata = {
  title: "Xaritoo Shop | Wear the spirit of community",
  description: "Discover Xaritoo custom apparel and accessories. Choose a piece and enquire or place your order directly on WhatsApp.",
  alternates: { canonical: "/shop" },
  openGraph: {
    title: "The Xaritoo Collection",
    description: "Custom pieces made to carry the Xaritoo spirit. Shop by WhatsApp.",
    url: "/shop",
    type: "website",
    images: [{ url: "/images/xaritoo-culture.jpeg", alt: "Xaritoo culture and community" }],
  },
};

const products = [
  {
    name: "Xaritoo Heritage Scarf",
    category: "Wear your roots",
    description: "A statement scarf with a custom Xaritoo finish. Ask us about available colors and personalization.",
    palette: "linear-gradient(145deg,#492364,#241236)",
    motif: "scarf",
  },
  {
    name: "Xaritoo Knit Beanie",
    category: "Everyday essentials",
    description: "A cozy custom beanie made for everyday wear, with Xaritoo-inspired details.",
    palette: "linear-gradient(145deg,#a98135,#65491f)",
    motif: "beanie",
  },
  {
    name: "Custom Boubou",
    category: "Made for you",
    description: "A personalized traditional piece. Contact us to discuss fabric, fit, details, and lead time.",
    palette: "linear-gradient(145deg,#3d684e,#203d2d)",
    motif: "boubou",
  },
];

function ProductArtwork({ motif }: { motif: string }) {
  if (motif === "scarf") {
    return <svg viewBox="0 0 150 170" aria-hidden="true"><path d="M35 13c14 7 25 5 40 1 13-4 24-2 38 3l-6 101c-13 2-23-2-35-5-13-3-25 1-39 6z" fill="currentColor"/><path d="M35 33c25 10 47-7 76-1M34 49c26 10 48-7 76-1M33 118c14-5 26-8 39-5 12 3 22 7 35 5" fill="none" stroke="#32194d" strokeOpacity=".7" strokeWidth="3"/><path d="M47 137l-4 19m14-18-2 19m54-22 3 18m-14-20 1 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg>;
  }
  if (motif === "beanie") {
    return <svg viewBox="0 0 150 170" aria-hidden="true"><path d="M28 98c0-35 21-64 48-64s48 29 48 64v12H28z" fill="currentColor"/><path d="M22 94h108v27H22z" fill="#f2ecf7"/><path d="M29 101h94v12H29z" fill="#5b2c83"/><circle cx="76" cy="26" r="10" fill="#f2ecf7"/><path d="M52 61v25m24-28v28m23-25v25" stroke="#32194d" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round"/></svg>;
  }
  return <svg viewBox="0 0 150 170" aria-hidden="true"><path d="M48 27 75 17l27 10 21 25-16 14-8-12v91H51V54l-8 12-16-14z" fill="currentColor"/><path d="M51 63c13 9 35 9 48 0M51 76c13 8 35 8 48 0" fill="none" stroke="#31543f" strokeWidth="3"/><path d="M75 32v16m-8-8h16m-8 0 8 8m-8-8-8 8" stroke="#f2ecf7" strokeWidth="2" strokeLinecap="round"/></svg>;
}

export default function ShopPage() {
  return (
    <main id="main-content" className="shop-page">
      <section className="shop-hero" aria-labelledby="shop-title">
        <div className="shop-hero__content">
          <span className="shop-kicker">Xaritoo collection · Culture in every thread</span>
          <h1 id="shop-title">Wear the spirit<br />of <em>community.</em></h1>
          <p>Discover custom Xaritoo pieces made to celebrate our roots, our people, and the connections that help every seed grow.</p>
          <div className="shop-hero__actions">
            <a className="shop-button shop-button--gold" href="#collection">Explore the collection <span aria-hidden="true">&nbsp;↓</span></a>
            <a className="shop-button shop-button--outline" href={whatsappUrl("Hello Xaritoo! I would like to ask about your custom merchandise collection.")} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="shop-benefits" aria-label="Shopping with Xaritoo">
        <div className="shop-benefit"><strong>Made with meaning</strong><span>Pieces inspired by Xaritoo culture, identity, and community.</span></div>
        <div className="shop-benefit"><strong>Personalized for you</strong><span>Ask about colors, sizes, and custom details before ordering.</span></div>
        <div className="shop-benefit"><strong>Order directly</strong><span>Talk to our team on WhatsApp to confirm availability and price.</span></div>
      </section>

      <section className="shop-collection" id="collection" aria-labelledby="collection-title">
        <div className="shop-collection__heading">
          <div><span className="shop-kicker">The collection</span><h2 id="collection-title">A little Xaritoo, wherever you go.</h2></div>
          <p>Each item is custom-made or prepared to order. Message us to confirm current options, pricing, and delivery details.</p>
        </div>
        <div className="shop-product-grid">
          {products.map((product, index) => {
            const message = `Hello Xaritoo! I am interested in the ${product.name}. Please share the available colors/sizes, price, and ordering details.`;
            return (
              <article className="shop-product" key={product.name}>
                <div className="shop-product__art" style={{ "--product-bg": product.palette } as React.CSSProperties}>
                  <span className="shop-product__mark">Xaritoo · No seed grows alone</span>
                  <div className="shop-product__symbol"><ProductArtwork motif={product.motif} /></div>
                  <span className="shop-product__number">0{index + 1}</span>
                </div>
                <div className="shop-product__details">
                  <span className="shop-product__category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="shop-product__footer">
                    <span className="shop-product__price">Price on request</span>
                    <a className="shop-product__buy" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" aria-label={`Ask about ${product.name} on WhatsApp`}>Order on WhatsApp <span aria-hidden="true">&nbsp;↗</span></a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="shop-custom" aria-labelledby="custom-order-title">
        <div className="shop-custom__inner">
          <div><span className="shop-kicker">Your idea, your Xaritoo</span><h2 id="custom-order-title">Looking for something personal?</h2><p>Tell us what you have in mind. We’ll help you explore custom pieces, available options, and the next steps for your order.</p></div>
          <a className="shop-button shop-button--gold" href={whatsappUrl("Hello Xaritoo! I have an idea for a personalized item. Can you help me explore custom options?")} target="_blank" rel="noopener noreferrer">Discuss a custom order <span aria-hidden="true">&nbsp;↗</span></a>
        </div>
      </section>
    </main>
  );
}
