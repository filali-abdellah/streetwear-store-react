import { formatPrice } from '../lib/format.js';

export default function ProductCard({ product, index, onQuickView }) {
  return (
    <article className="product-card">
      <button type="button" className="product-media" onClick={() => onQuickView(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="new-badge">{product.tag || 'NEW'}</span>
      </button>
      <div className="product-meta">
        <span className="product-num">{String(index + 1).padStart(2, '0')}.</span>
        <div>
          <h3>{product.name.toUpperCase()}</h3>
          <p>{product.category}</p>
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <span className="color-dots"><i /><i className="light" /></span>
      </div>
      <button type="button" className="quick-add" onClick={() => onQuickView(product)}>
        Quick view +
      </button>
    </article>
  );
}
