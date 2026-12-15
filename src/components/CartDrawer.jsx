import { useEffect } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { products } from '../data/products.js';
import { formatPrice } from '../lib/format.js';

export function resolveLines(lines) {
  return lines
    .map((line) => {
      const product = products.find((p) => p.id === line.productId);
      return product ? { ...line, product, lineTotal: product.price * line.qty } : null;
    })
    .filter(Boolean);
}

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { lines, setQty, removeItem } = useCart();
  const resolved = resolveLines(lines);
  const subtotal = resolved.reduce((sum, line) => sum + line.lineTotal, 0);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      <div className="offcanvas-backdrop fade show" onClick={onClose} aria-hidden="true" />
      <aside
        className="offcanvas offcanvas-end show cart-drawer"
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div className="offcanvas-header border-bottom">
          <h2 className="offcanvas-title h5 fw-bold">Your cart</h2>
          <button
            type="button"
            className="btn-close"
            aria-label="Close cart"
            onClick={onClose}
          />
        </div>

        <div className="offcanvas-body d-flex flex-column">
          {resolved.length === 0 ? (
            <div className="text-center py-5">
              <p className="h6 fw-semibold">Your cart is empty.</p>
              <p className="text-secondary small mb-3">
                Add something from the latest drop to get started.
              </p>
              <button type="button" className="btn btn-dark btn-sm" onClick={onClose}>
                Continue shopping
              </button>
            </div>
          ) : (
            <>
              <ul className="list-unstyled flex-grow-1">
                {resolved.map((line) => (
                  <li
                    key={`${line.productId}__${line.size}`}
                    className="d-flex gap-3 py-3 border-bottom"
                  >
                    <div
                      className="cart-thumb"
                      style={{ background: line.product.gradient }}
                      aria-hidden="true"
                    >
                      {line.product.initials}
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between gap-2">
                        <p className="fw-semibold mb-0">{line.product.name}</p>
                        <p className="fw-semibold mb-0 text-nowrap">
                          {formatPrice(line.lineTotal)}
                        </p>
                      </div>
                      <p className="text-secondary small mb-2">
                        Size {line.size} · {formatPrice(line.product.price)} each
                      </p>
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="btn-group btn-group-sm" role="group" aria-label="Quantity">
                          <button
                            type="button"
                            className="btn btn-outline-dark"
                            aria-label={`Decrease quantity of ${line.product.name}`}
                            onClick={() => setQty(line.productId, line.size, line.qty - 1)}
                          >
                            −
                          </button>
                          <span className="btn btn-outline-dark disabled qty-display">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            className="btn btn-outline-dark"
                            aria-label={`Increase quantity of ${line.product.name}`}
                            onClick={() =>
                              setQty(line.productId, line.size, Math.min(9, line.qty + 1))
                            }
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="btn btn-link btn-sm text-danger text-decoration-none p-0"
                          onClick={() => removeItem(line.productId, line.size)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <div className="d-flex justify-content-between fw-bold fs-5 mb-1">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="text-secondary small">
                  Shipping calculated at checkout. Demo store — no real payments are processed.
                </p>
                <button type="button" className="btn btn-dark w-100" onClick={onCheckout}>
                  Go to checkout
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
