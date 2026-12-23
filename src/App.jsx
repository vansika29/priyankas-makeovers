import { useState } from "react";
import "./App.css";

const WHATSAPP_NUMBER = "919677065652";
const instagramUrl = "https://www.instagram.com/priyankas_makeovers/";

const portfolio = [
  {
    title: "Traditional Bridal Look",
    tag: "TRADITIONAL BRIDAL",
    image: "/images/portfolio/Traditional-Bride.jpg",
  },
  {
    title: "Indo-Western Bridal Look",
    tag: "INDO-WESTERN",
    image: "/images/portfolio/Indo-Western.jpg",
  },
  {
    title: "South Indian Bridal Look",
    tag: "SOUTH INDIAN BRIDAL",
    image: "/images/portfolio/South-Indian.jpg",
  },
  {
    title: "Soft and Elegant Bridal Look",
    tag: "SOFT BRIDAL",
    image: "/images/portfolio/Soft-Elegant.JPG",
  },
  {
    title: "Reception Bridal Look",
    tag: "RECEPTION",
    image: "/images/portfolio/Reception.jpg",
  },
  {
    title: "Baby Shower",
    tag: "BABY SHOWER",
    image: "/images/portfolio/Baby-Shower.JPG",
  },
  {
    title: "Engagement Function",
    tag: "ENGAGEMENT",
    image: "/images/portfolio/engagement.jpg",
  },
  {
    title: "Mature Skin Makeup",
    tag: "MATURE SKIN",
    image: "/images/portfolio/Mature-Skin.jpg",
  },
  {
  title: "Party Makeup",
  tag: "PARTY MAKEUP",
  image: "/images/portfolio/Party-Makeup.JPG"
  },
  {
    title: "HD Makeup",
    tag: "HD MAKEUP",
    image: "/images/portfolio/HD-Makeup.JPG",
  },
  {
    title: "Soft Glam Makeup",
    tag: "SOFT GLAM",
    image: "/images/portfolio/Soft-Glam.JPG",
  },
  {
    title: "Wedding Guest Makeup",
    tag: "WEDDING GUEST",
    image: "/images/portfolio/Guest.jpg",
  },
];

const hairstyles = [
  {
    title: "Soft Bouncy Curls",
    description: "Voluminous curls with a soft, glamorous finish.",
    image: "/images/hairstyles/Soft-Bouncy-Curls.JPG",
  },
  {
    title: "The Bridal Bun",
    description: "An elegant bun styled for your special day.",
    image: "/images/hairstyles/Bridal-bun.jpg",
  },
  {
    title: "Hair Updo",
    description: "A beautifully structured hairstyle for special occasions.",
    image: "/images/hairstyles/hair-updo.jpg",
  },
  {
    title: "Fun Hairstyle",
    description: "Playful styling for celebrations and parties.",
    image: "/images/hairstyles/fun-hair.jpg",
  },
  {
    title: "Hair is the Showstopper",
    description: "Statement hairstyling that completes your entire look.",
    image: "/images/hairstyles/showstopper-hair.JPG",
  },
  {
    title: "Messy Braid",
    description: "A relaxed braid with a romantic, textured finish.",
    image: "/images/hairstyles/Messy-Braid.jpg",
  },
  {
    title: "Open Hair",
    description: "Beautifully styled open hair with natural movement.",
    image: "/images/hairstyles/Open-Hair.JPG",
  },
  {
    title: "South Indian Braid",
    description: "Traditional braid styling with beautiful detailing.",
    image: "/images/hairstyles/South-Indian-Braid.jpg",
  },
  {
    title: "It's All About the Accessories",
    description: "A hairstyle elevated with beautiful accessories.",
    image: "/images/hairstyles/hair-accessories.JPG",
  },
];

const drapes = [
  {
    title: "South Indian Draping",
    description: "Traditional South Indian saree styling with elegant pleats.",
    image: "/images/draping/South-indian-drape.jpg",
  },
  {
    title: "The Flower Drape",
    description: "A graceful drape complemented by floral details.",
    image: "/images/draping/flower-drape.JPG",
  },
  {
    title: "The Knot Drape",
    description: "A distinctive draping style with a beautifully placed knot.",
    image: "/images/draping/knot-drape.jpg",
  },
  {
    title: "The Two Way Drape",
    description: "A versatile drape offering a contemporary silhouette.",
    image: "/images/draping/two-way.JPG",
  },
  {
    title: "Traditional Drape",
    description: "Timeless traditional saree draping with classic pleats.",
    image: "/images/draping/Traditional-Drape.jpg",
  },
];

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openWhatsApp = (message = "Hello Priyanka's Makeovers! I would like to enquire about your services. Please share the details. Thank you!") => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Priyanka's Makeovers home">
  <img src="/images/Logo.png" alt="" className="brand-logo" />
  <div className="wordmark-text">
    <span>Priyanka's</span>
    <small>MAKEOVERS</small>
  </div>
</a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#packages">Packages</a>
          <a href="#hairstyles">Hairstyles</a>
          <a href="#draping">Draping</a>
          <a href="#about">About</a>
        </nav>
       <button
  className="menu-toggle"
  type="button"
  aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
  aria-expanded={sidebarOpen}
  onClick={() => setSidebarOpen(!sidebarOpen)}
>
  MENU
</button>
        <button className="header-cta" onClick={() => openWhatsApp()}>Enquire <span>↗</span></button>
      </header>

      <div className={`sidebar-backdrop ${sidebarOpen ? "is-open" : ""}`} onClick={closeSidebar} aria-hidden="true"></div>
      <aside className={`site-sidebar ${sidebarOpen ? "is-open" : ""}`} aria-label="Site navigation" aria-hidden={!sidebarOpen}>
        <div className="sidebar-top"><span>EXPLORE</span><button type="button" aria-label="Close navigation menu" onClick={closeSidebar}>×</button></div>
        <p className="sidebar-brand">Priyanka's<br /><em>Makeovers</em></p>
        <nav>{[["01", "Portfolio", "#portfolio"], ["02", "Packages", "#packages"], ["03", "Hairstyles", "#hairstyles"], ["04", "Draping", "#draping"]].map(([num, label, href]) => <a key={href} href={href} onClick={closeSidebar}><span>{num}</span>{label}<b>↗</b></a>)}</nav>
        <button className="sidebar-enquire" onClick={() => { closeSidebar(); openWhatsApp(); }}>Enquire on WhatsApp ↗</button>
      </aside>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">01&nbsp; / &nbsp;PRIYANKA'S MAKEOVERS</p>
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
            src="/images/hero/main-hero.JPG"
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
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Priyanka's Makeovers! I would like to enquire about the Bridal package. Please share the details and pricing. Thank you!")}`} target="_blank" rel="noreferrer">Enquire about bridal ↗</a>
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
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Priyanka's Makeovers! I would like to enquire about the Party Makeup package. Please share the details and pricing. Thank you!")}`} target="_blank" rel="noreferrer">Enquire about party makeup ↗</a>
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
      <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Priyanka's Makeovers! I would like to enquire about the Guest Glam package. Please share the details and pricing. Thank you!")}`} target="_blank" rel="noreferrer">Enquire about guest glam ↗</a>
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

      <section className="about-section" id="about">
        <div className="about-copy">
          <p className="eyebrow">06&nbsp; / &nbsp;ABOUT US</p>
          <h2>Beauty that feels<br /><em>like you.</em></h2>
          <p>At Priyanka's Makeovers, every look is thoughtfully created around your personality, your occasion and the details that make you feel your best. From bridal makeup to hairstyling and saree draping, the focus is always on making your moment memorable.</p>
          <button className="about-whatsapp" onClick={() => openWhatsApp()}> <span className="social-icon">☏</span> Enquire on WhatsApp ↗</button>
        </div>
        <div className="about-contact">
          <p className="eyebrow">LET'S CONNECT</p>
          <a className="contact-row" href="tel:+919677065652"><span className="contact-icon">☎</span><span><small>PHONE</small><strong>+91 96770 65652</strong></span><b>↗</b></a>
          <a className="contact-row" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><span className="contact-icon">◉</span><span><small>WHATSAPP</small><strong>Chat with us</strong></span><b>↗</b></a>
          <a className="contact-row" href={instagramUrl} target="_blank" rel="noreferrer"><span className="contact-icon">◎</span><span><small>INSTAGRAM</small><strong>@priyankas_makeovers</strong></span><b>↗</b></a>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
  <img src="/images/Logo.png" alt="" className="brand-logo" />
  <div className="wordmark-text">
    <span>Priyanka's</span>
    <small>MAKEOVERS</small>
  </div>
</a>
        <p>Makeup artistry&nbsp; / &nbsp;Hairstyling&nbsp; / &nbsp;Saree draping</p>
        <div><a href={instagramUrl} target="_blank" rel="noreferrer"><span className="footer-social-icon">◎</span> Instagram ↗</a><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><span className="footer-social-icon">☏</span> WhatsApp ↗</a><a href="#home">Back to top ↑</a></div>
      </footer>
    </main>
  );
}

export default App;
