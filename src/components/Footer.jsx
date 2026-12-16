import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div>
          <Logo size={34} />
          <p className="footer-tag">FLY WITH EGO</p>
        </div>
        <nav className="footer-nav">
          <a href="#shop">Shop</a><a href="#story">About</a>
          <a href="#contact">Contact</a><a href="#lookbook">Lookbook</a>
        </nav>
        <div className="footer-social">◎ ♪ ▶</div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} FALEGO. All rights reserved.</span>
        <span>Demo storefront — no real payments.</span>
      </div>
    </footer>
  );
}
