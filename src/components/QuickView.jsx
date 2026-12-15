import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../lib/format.js';

export default function QuickView({ product, onClose, onAdded }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState('');

  // Reset the form whenever a different product is opened.
  useEffect(() => {
    setSize(product && product.sizes.length === 1 ? product.sizes[0] : null);
    setQty(1);
    setError('');
  }, [product]);

  // Close on Escape.
  useEffect(() => {
    if (!product) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const handleAdd = () => {
    if (!size) {
      setError('Please choose a size first.');
      return;
    }
    addItem(product.id, size, qty);
    onClose();
    onAdded();
  };

  return (
    <>
      <div className="modal-backdrop fade show" onClick={onClose} aria-hidden="true" />
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${product.name}`}
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0 overflow-hidden">
            <div className="row g-0">
              <div
                className="col-md-5 product-visual product-visual-lg"
                style={{ background: product.gradient }}
              >
                <span className="product-initials" aria-hidden="true">
                  {product.initials}
                </span>
                {product.tag && <span className="badge product-tag">{product.tag}</span>}
              </div>
              <div className="col-md-7">
                <div className="modal-header border-0 pb-0">
                  <div>
                    <p className="text-uppercase small text-secondary mb-1">
                      {product.category}
                    </p>
                    <h2 className="modal-title h4 fw-bold">{product.name}</h2>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close quick view"
                    onClick={onClose}
                  />
                </div>
                <div className="modal-body">
                  <p className="fs-5 fw-bold mb-2">{formatPrice(product.price)}</p>
                  <p className="text-secondary">{product.description}</p>

                  <p className="fw-semibold mb-2" id="quickview-size-label">
                    Size
                  </p>
                  <div
                    className="d-flex flex-wrap gap-2 mb-3"
                    role="group"
                    aria-labelledby="quickview-size-label"
                  >
                    {product.sizes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        className={`btn btn-sm ${
                          size === option ? 'btn-dark' : 'btn-outline-dark'
                        }`}
                        aria-pressed={size === option}
                        onClick={() => {
                          setSize(option);
                          setError('');
                        }}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  {error && (
                    <p className="text-danger small" role="alert">
                      {error}
                    </p>
                  )}

                  <div className="d-flex align-items-center gap-3 flex-wrap">
                    <div className="btn-group" role="group" aria-label="Quantity">
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        aria-label="Decrease quantity"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                      >
                        −
                      </button>
                      <span className="btn btn-outline-dark disabled qty-display" aria-live="polite">
                        {qty}
                      </span>
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        aria-label="Increase quantity"
                        onClick={() => setQty((q) => Math.min(9, q + 1))}
                      >
                        +
                      </button>
                    </div>
                    <button type="button" className="btn btn-dark flex-grow-1" onClick={handleAdd}>
                      Add to cart — {formatPrice(product.price * qty)}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
