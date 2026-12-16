import { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Logo from './components/Logo.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import QuickView from './components/QuickView.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutForm from './components/CheckoutForm.jsx';
import Footer from './components/Footer.jsx';
import Cursor from './components/Cursor.jsx';
import { categories, products } from './data/products.js';
import { heroImage, signatureImage, storyImage, lookbookImages, categoryImages } from './data/images.js';
import { formatPrice } from './lib/format.js';

const signature = products[0];

export default function App() {
  const [view, setView] = useState('shop');
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Scroll-reveal: fade/slide in anything marked data-reveal (staggered via --d).
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.in-view)');
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('in-view'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [view, activeCategory, search]);

  // Subtle hero parallax (desktop, motion-safe).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        document.documentElement.style.setProperty('--parallax', `${y * 0.12}px`);
        document.documentElement.style.setProperty('--parallax-sm', `${y * -0.05}px`);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); };
  }, [view]);

  const visibleProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) =>
      (activeCategory === 'All' || p.category === activeCategory) &&
      (!q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)));
  }, [activeCategory, search]);

  const goCategory = (c) => {
    setActiveCategory(c); setView('shop');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (view === 'checkout') {
    return (
      <div id="top" className="page">
        <Cursor />
        <Header onCartOpen={() => setCartOpen(true)} onShop={() => setView('shop')} />
        <main><CheckoutForm onBack={() => setView('shop')} onDone={() => setView('shop')} /></main>
        <Footer />
        <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => setCartOpen(false)} />
      </div>
    );
  }

  return (
    <div id="top" className="page">
      <Cursor />
      <Header onCartOpen={() => setCartOpen(true)} />

      <section className="hero">
        <div className="hero-copy">
          <p className="kicker">STREETWEAR <span>ESSENTIALS</span></p>
          <div className="hero-logo"><Logo size={110} /></div>
          <h1>FLY WITH EGO</h1>
          <p className="hero-text">
            More than just clothes. It's a statement. A mindset.
            FALEGO is for those who move different.
          </p>
          <a href="#shop" className="btn-outline-light-custom">SHOP NOW →</a>
          <div className="hero-dots"><b>01</b><span>—</span><span>02</span><span>03</span></div>
        </div>
        <div className="hero-model">
          <img src={heroImage} alt="Model wearing the FALEGO signature black hoodie" />
        </div>
        <aside className="hero-panel">
          <span className="vertical-note">FALEGO / EST. 2026</span>
          <img src={signatureImage} alt="Signature hoodie fabric detail" />
          <h2>SIGNATURE HOODIE</h2>
          <p>BLACK<br />DROP 001</p>
          <strong>{formatPrice(signature.price)}</strong>
          <button type="button" className="view-details" onClick={() => setQuickViewProduct(signature)}>
            VIEW DETAILS →
          </button>
        </aside>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <span key={n} className="marquee-chunk">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i}>FALEGO <i>✦</i> FLY WITH EGO <i>✦</i> DROP 001 <i>✦</i> STREETWEAR ESSENTIALS <i>✦</i>&nbsp;</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <ProductGrid
        products={visibleProducts}
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        search={search}
        onSearchChange={setSearch}
        onQuickView={setQuickViewProduct}
      />

      <section className="cat-banners">
        {[
          ['HOODIES', 'Hoodies', categoryImages.hoodies],
          ['CARGO PANTS', 'Pants', categoryImages.cargo],
          ['ACCESSORIES', 'Accessories', categoryImages.accessories],
        ].map(([label, cat, img]) => (
          <button key={label} type="button" className="cat-banner" data-reveal data-cursor-label="SHOP" onClick={() => goCategory(cat)}>
            <img src={img} alt={label} loading="lazy" />
            <span className="cat-label"><Logo size={26} /><b>{label}</b><small>SHOP NOW →</small></span>
          </button>
        ))}
      </section>

      <section className="lookbook" id="lookbook" data-reveal>
        <div className="section-head">
          <h2>LOOKBOOK</h2><span className="head-line" />
          <span className="view-all">FOLLOW US @falego.official</span>
        </div>
        <div className="lookbook-strip">
          {lookbookImages.map((src, i) => (
            <img key={i} data-reveal style={{ '--d': `${i * 70}ms` }} src={src} alt={`FALEGO lookbook ${i + 1}`} loading="lazy" />
          ))}
        </div>
      </section>

      <section className="story" id="story" data-reveal>
        <div className="story-media">
          <img src={storyImage} alt="FALEGO hoodie back graphic" loading="lazy" />
          <span className="story-stamp"><Logo size={30} /><small>EST. 2026<br />FÈS, MOROCCO</small></span>
        </div>
        <div className="story-copy">
          <p className="kicker">OUR STORY</p>
          <h2>BUILT FOR<br />THE DIFFERENT</h2>
          <p>
            FALEGO — falcon plus ego — was created for the ones who don't follow
            trends, they set them. Inspired by the streets, driven by self-expression,
            we make essentials that blend comfort, quality and attitude.
          </p>
          <a href="#shop" className="btn-outline-light-custom">LEARN MORE →</a>
        </div>
        <ul className="features">
          <li><span>◍</span><div><b>PREMIUM FABRIC</b><p>Long lasting comfort</p></div></li>
          <li><span>◎</span><div><b>MODERN FIT</b><p>Street-ready silhouettes</p></div></li>
          <li><span>✦</span><div><b>LIMITED DROPS</b><p>Exclusive releases</p></div></li>
          <li><span>➤</span><div><b>FAST DELIVERY</b><p>Across Morocco</p></div></li>
        </ul>
      </section>

      <section className="newsletter" data-reveal>
        <div>
          <h2>STAY IN THE LOOP</h2>
          <p>Get updates on new drops, exclusive offers and more.</p>
        </div>
        {subscribed ? (
          <p className="subscribed">You're in. Welcome to FALEGO. 🦅</p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) setSubscribed(true); }}>
            <input type="email" required placeholder="Enter your email address" value={email}
              onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
            <button type="submit">SUBSCRIBE →</button>
          </form>
        )}
      </section>

      <Footer />
      <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)}
        onAdded={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)}
        onCheckout={() => { setCartOpen(false); setView('checkout'); window.scrollTo({ top: 0 }); }} />
    </div>
  );
}
