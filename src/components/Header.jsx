import { useCart } from '../context/CartContext.jsx';
import { brandLogo } from '../data/images.js';

export default function Header({ onCartOpen }) {
  const { itemCount } = useCart();

  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand navbar-dark container px-3 px-md-4">
        <a className="navbar-brand brand d-flex align-items-center gap-2" href="#top">
          <img className="brand-logo" src={brandLogo} alt="Monolith Supply logo" />
          <span>
            MONOLITH<span className="brand-accent"> SUPPLY</span>
          </span>
        </a>
        <div className="navbar-nav ms-auto align-items-center gap-3">
          <a className="nav-link d-none d-sm-block" href="#shop">
            Shop
          </a>
          <a className="nav-link d-none d-sm-block" href="#about">
            About
          </a>
          <button
            type="button"
            className="btn btn-light btn-sm position-relative fw-semibold"
            onClick={onCartOpen}
            aria-label={`Open cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
          >
            Cart
            {itemCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
