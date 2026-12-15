import { formatPrice } from '../lib/format.js';

export default function ProductCard({ product, onQuickView }) {
  return (
    <article className="card product-card h-100 border-0 shadow-sm">
      <button
        type="button"
        className="product-visual btn p-0 text-start"
        style={{ background: product.gradient }}
        onClick={() => onQuickView(product)}
        aria-label={`Quick view ${product.name}`}
      >
        <span className="product-initials" aria-hidden="true">
          {product.initials}
        </span>
        {product.tag && <span className="badge product-tag">{product.tag}</span>}
      </button>
      <div className="card-body d-flex flex-column">
        <p className="text-uppercase small text-secondary mb-1">{product.category}</p>
        <h3 className="h6 card-title mb-2">{product.name}</h3>
        <div className="mt-auto d-flex align-items-center justify-content-between gap-2">
          <span className="fw-bold">{formatPrice(product.price)}</span>
          <button
            type="button"
            className="btn btn-dark btn-sm"
            onClick={() => onQuickView(product)}
          >
            Quick view
          </button>
        </div>
      </div>
    </article>
  );
}
