import { useState } from "react";
import "./App.css";

const WHATSAPP_NUMBER = "919677065652";
const instagramUrl = "https://www.instagram.com/priyankas_makeovers/";

const portfolio = [
  {
    title: "Traditional Bridal Look",
    tag: "TRADITIONAL BRIDAL",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Indo-Western Bridal Look",
    tag: "INDO-WESTERN",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "South Indian Bridal Look",
    tag: "SOUTH INDIAN BRIDAL",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Soft and Elegant Bridal Look",
    tag: "SOFT BRIDAL",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Reception Bridal Look",
    tag: "RECEPTION",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Baby Shower",
    tag: "BABY SHOWER",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Engagement Function",
    tag: "ENGAGEMENT",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Mature Skin Makeup",
    tag: "MATURE SKIN",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1100&q=85",
  },
  {
  title: "Party Makeup",
  tag: "PARTY MAKEUP",
  image: "/images/portfolio/party-makeup.webp"
  },
  {
    title: "HD Makeup",
    tag: "HD MAKEUP",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Soft Glam Makeup",
    tag: "SOFT GLAM",
    image: "https://images.unsplash.com/photo-1526510747491-58f928ec870f?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Wedding Guest Makeup",
    tag: "WEDDING GUEST",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1100&q=85",
  },
];

const hairstyles = [
  {
    title: "Soft Bouncy Curls",
    description: "Voluminous curls with a soft, glamorous finish.",
    image: "https://images.unsplash.com/photo-1519690454903-4cc3f2b8b4c4?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Bridal Bun",
    description: "An elegant bun styled for your special day.",
    image: "https://images.unsplash.com/photo-1523263685509-57c1d050d19b?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Hair Updo",
    description: "A beautifully structured hairstyle for special occasions.",
    image: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Fun Hairstyle",
    description: "Playful styling for celebrations and parties.",
    image: "https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Hair is the Showstopper",
    description: "Statement hairstyling that completes your entire look.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Messy Braid",
    description: "A relaxed braid with a romantic, textured finish.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Open Hair",
    description: "Beautifully styled open hair with natural movement.",
    image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "South Indian Braid",
    description: "Traditional braid styling with beautiful detailing.",
    image: "https://images.unsplash.com/photo-1512316609839-ce289d3eba0a?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "It's All About the Accessories",
    description: "A hairstyle elevated with beautiful accessories.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85",
  },
];

const drapes = [
  {
    title: "South Indian Draping",
    description: "Traditional South Indian saree styling with elegant pleats.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Flower Drape",
    description: "A graceful drape complemented by floral details.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Knot Drape",
    description: "A distinctive draping style with a beautifully placed knot.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e8?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "The Two Way Drape",
    description: "A versatile drape offering a contemporary silhouette.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Traditional Drape",
    description: "Timeless traditional saree draping with classic pleats.",
    image: "https://images.unsplash.com/photo-1614251055880-ee96e4803393?auto=format&fit=crop&w=900&q=85",
  },
];

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    service: "Bridal makeup",
    details: "",
  });

  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  const submitEnquiry = (event) => {
    event.preventDefault();
    const message = [
      "Hello Priyanka's Makeovers!",
      "I would like to enquire about your services.",
      "",
      `Name: ${form.name}`,
      `Email: ${form.email || "Not provided"}`,
      `Contact number: ${form.phone || "Not provided"}`,
      `Event date: ${form.date || "Not decided"}`,
      `Service required: ${form.service}`,
      `Additional details: ${form.details || "None"}`,
      "",
      "Please share the package details and pricing. Thank you!",
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Priyanka's Makeovers home">
          <span>Priyanka's</span>
          <small>MAKEOVERS</small>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#portfolio">Portfolio</a>
          <a href="#packages">Packages</a>
          <a href="#hairstyles">Hairstyles</a>
          <a href="#draping">Draping</a>
        </nav>
        <a className="header-cta" href="#enquire">Enquire <span>↗</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">01&nbsp; / &nbsp;THE BRIDAL BEAUTY STUDIO</p>
          <h1>Still you.<br />Just a little<br /><em>more luminous.</em></h1>
          <p className="hero-description">
            Bridal and occasion makeup, hairstyling, and saree draping,
            thoughtfully styled around you.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#portfolio">Explore the portfolio <span>↓</span></a>
            <a className="text-link" href="#packages">View packages <span>↗</span></a>
          </div>
          <p className="hero-caption">MAKEUP&nbsp; / &nbsp;HAIR&nbsp; / &nbsp;DRAPING</p>
        </div>
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1595959183082-7b570b7e08b2?auto=format&fit=crop&w=1400&q=90"
            alt="Elegant bridal beauty inspiration"
          />
          <div className="image-note">BEAUTY, WITH A PERSONAL TOUCH</div>
        </div>
      </section>

      <section className="studio-strip">
        <span>THE SERVICES</span>
        <p><b>01</b> Makeup artistry</p>
        <p><b>02</b> Hairstyling</p>
        <p><b>03</b> Saree draping</p>
      </section>

      <section className="section portfolio-section" id="portfolio">
        <div className="section-heading">
          <p className="eyebrow">02&nbsp; / &nbsp;THE PORTFOLIO</p>
          <div>
            <h2>The makeup edit</h2>
            <p>From softly defined eyes to a statement lip, see<br className="desktop-only" /> how the makeup changes with the occasion.</p>
          </div>
        </div>
        <div className="portfolio-grid">
          {portfolio.map((item, index) => (
            <article className={`portfolio-card portfolio-card-${index + 1}`} key={item.title}>
              <img src={item.image} alt={`${item.title} makeup inspiration`} loading="lazy" />
              <div className="card-meta"><h3>{item.title}</h3><span>{item.tag}</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section packages-section" id="packages">
  <div className="section-heading">
    <p className="eyebrow">03&nbsp; / &nbsp;THE PACKAGES</p>
    <div>
      <h2>Made for your moment</h2>
      <p>Choose a starting point. We'll tailor the look to<br className="desktop-only" /> your outfit, event, and preferred finish.</p>
    </div>
  </div>

  <div className="package-grid">
    <article className="package-card">
      <p className="eyebrow">01&nbsp; / &nbsp;THE WEDDING DAY</p>
      <h3>Bridal</h3>
      <p>Beautifully personalised bridal looks for your special day, tailored to your traditions, outfit and personal style.</p>
      <ul>
        <li>Traditional Bridal Look</li>
        <li>Indo-Western Bridal Look</li>
        <li>South Indian Bridal Look</li>
        <li>Soft and Elegant Bridal Look</li>
        <li>Reception Bridal Look</li>
        <li>And more</li>
      </ul>
      <a href="#enquire">Enquire about bridal ↗</a>
    </article>

    <article className="package-card featured-package">
      <p className="eyebrow">02&nbsp; / &nbsp;THE CELEBRATIONS</p>
      <h3>Party Makeup</h3>
      <p>Elegant and camera-ready makeup for celebrations, special occasions and memorable gatherings.</p>
      <ul>
        <li>Baby Shower</li>
        <li>Religious Functions</li>
        <li>Anniversaries</li>
        <li>Birthday Parties</li>
        <li>Engagement Functions</li>
        <li>And more</li>
      </ul>
      <a href="#enquire">Enquire about party makeup ↗</a>
    </article>

    <article className="package-card">
      <p className="eyebrow">03&nbsp; / &nbsp;THE GUEST LIST</p>
      <h3>Guest Glam</h3>
      <p>Flawless, personalised makeup for wedding guests and women who want to look and feel their best.</p>
      <ul>
        <li>Mature Skin Makeup</li>
        <li>HD Makeup</li>
        <li>Soft Glam Makeup</li>
        <li>Natural Makeup</li>
        <li>Wedding Guest Makeup</li>
        <li>And more</li>
      </ul>
      <a href="#enquire">Enquire about guest glam ↗</a>
    </article>
  </div>

  <p className="pricing-note">Every look is personalised. Get in touch for service details and pricing.</p>
</section>
      <section className="section catalogue-section" id="hairstyles">
        <div className="catalogue-intro">
          <p className="eyebrow">04&nbsp; / &nbsp;HAIRSTYLE CATALOGUE</p>
          <h2>The finishing<br /><em>touch</em></h2>
          <p>Explore styles that work with your hair texture, neckline, and accessories.</p>
          <span className="style-count">09 STYLES TO EXPLORE</span>
        </div>
        <div className="catalogue-grid">
          {hairstyles.map((item, i) => (
            <article className="catalogue-card" key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <p className="eyebrow">0{i + 1}&nbsp; / &nbsp;HAIRSTYLE</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section draping-section" id="draping">
        <div className="catalogue-intro">
          <p className="eyebrow">05&nbsp; / &nbsp;DRAPING CATALOGUE</p>
          <h2>The art of<br /><em>the drape</em></h2>
          <p>See how the same saree can take on a different shape, depending on how it's pleated and where the pallu falls.</p>
          <span className="style-count">05 STYLES TO EXPLORE</span>
        </div>
        <div className="catalogue-grid">
          {drapes.map((item, i) => (
            <article className="catalogue-card" key={item.title}>
              <img src={item.image} alt={item.title} loading="lazy" />
              <p className="eyebrow">0{i + 1}&nbsp; / &nbsp;DRAPING</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="enquiry-section" id="enquire">
        <div className="enquiry-copy">
          <p className="eyebrow">06&nbsp; / &nbsp;BOOKING ENQUIRIES</p>
          <h2>Let's plan<br /><em>your look.</em></h2>
          <p>Tell us what you're celebrating, when it's happening, and which services you're interested in.</p>
          <a className="instagram-link" href={instagramUrl} target="_blank" rel="noreferrer">Follow along on Instagram ↗</a>
        </div>
        <form className="enquiry-form" onSubmit={submitEnquiry}>
          <label>Name<input name="name" value={form.name} onChange={update} placeholder="Your full name" required /></label>
          <label>Email <span>(optional)</span><input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" /></label>
          <label>Contact number<input name="phone" type="tel" value={form.phone} onChange={update} placeholder="Your mobile number" /></label>
          <label>Event date<input name="date" type="date" value={form.date} onChange={update} /></label>
          <label className="full-field">Services<select name="service" value={form.service} onChange={update}><option>Bridal makeup</option><option>Engagement / Reception</option><option>Occasion makeup</option><option>Hairstyling</option><option>Saree draping</option><option>Multiple services</option></select></label>
          <label className="full-field">Anything else? <span>(optional)</span><textarea name="details" value={form.details} onChange={update} placeholder="Share your venue or a look you have in mind" rows="3" /></label>
          <button className="button button-light full-field" type="submit">Send enquiry on WhatsApp <span>↗</span></button>
          <p className="form-note">Your message will open in WhatsApp. Please press Send there to complete your enquiry.</p>
        </form>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home"><span>Priyanka's</span><small>MAKEOVERS</small></a>
        <p>Makeup artistry&nbsp; / &nbsp;Hairstyling&nbsp; / &nbsp;Saree draping</p>
        <div><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram ↗</a><a href="#home">Back to top ↑</a></div>
      </footer>
    </main>
  );
}

export default App;
