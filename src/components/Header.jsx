import { useCart } from '../context/CartContext.jsx';
import Logo from './Logo.jsx';

export default function Header({ onCartOpen, onShop }) {
  const { itemCount } = useCart();
  return (
    <header className="site-header">
      <a href="#top" className="brand"><Logo size={28} /></a>
      <nav className="main-nav">
        <a href="#top" className="active">Home</a>
        <a href="#shop" onClick={onShop}>Shop</a>
        <a href="#story">About</a>
        <a href="#lookbook">Lookbook</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-icons">
        <a href="#shop" aria-label="Search" onClick={onShop}>⌕</a>
        <span aria-label="Account">◯</span>
        <button type="button" className="cart-btn" onClick={onCartOpen} aria-label="Open cart">
          🛒{itemCount > 0 && <span className="cart-count">{itemCount}</span>}
        </button>
      </div>
    </header>
  );
}
