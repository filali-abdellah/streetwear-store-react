import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { resolveLines } from './CartDrawer.jsx';
import { formatPrice } from '../lib/format.js';

const SHIPPING = 40; // flat demo shipping fee in MAD

const initialForm = {
  name: '',
  email: '',
  phone: '',
  city: '',
  address: '',
  payment: 'cod',
};

export default function CheckoutForm({ onBack, onDone }) {
  const { lines, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  const resolved = resolveLines(lines);
  const subtotal = resolved.reduce((sum, line) => sum + line.lineTotal, 0);
  const total = subtotal + (resolved.length > 0 ? SHIPPING : 0);

  const update = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (form.phone.replace(/\D/g, '').length < 9) {
      next.phone = 'Enter a valid phone number.';
    }
    if (!form.city.trim()) next.city = 'City is required.';
    if (!form.address.trim()) next.address = 'Address is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (resolved.length === 0 || !validate()) return;
    // Demo only: nothing is sent anywhere and no payment is taken.
    setOrder({
      reference: `MS-${Date.now().toString(36).toUpperCase()}`,
      name: form.name.trim(),
      city: form.city.trim(),
      itemCount: resolved.reduce((sum, line) => sum + line.qty, 0),
      total,
      payment: form.payment,
    });
    clearCart();
  };

  if (order) {
    return (
      <section className="container px-3 px-md-4 py-5">
        <div className="confirmation card border-0 shadow-sm mx-auto p-4 p-md-5 text-center">
          <p className="confirmation-check" aria-hidden="true">
            ✓
          </p>
          <h2 className="h3 fw-bold">Order confirmed (demo)</h2>
          <p className="text-secondary">
            Thanks, {order.name}. This was a demo checkout — no payment was taken and
            nothing will be shipped.
          </p>
          <dl className="row text-start mx-auto confirmation-details">
            <dt className="col-6">Order reference</dt>
            <dd className="col-6 text-end">{order.reference}</dd>
            <dt className="col-6">Items</dt>
            <dd className="col-6 text-end">{order.itemCount}</dd>
            <dt className="col-6">Delivery city</dt>
            <dd className="col-6 text-end">{order.city}</dd>
            <dt className="col-6">Payment method</dt>
            <dd className="col-6 text-end">
              {order.payment === 'cod' ? 'Cash on delivery' : 'Card (demo)'}
            </dd>
            <dt className="col-6">Total</dt>
            <dd className="col-6 text-end fw-bold">{formatPrice(order.total)}</dd>
          </dl>
          <button type="button" className="btn btn-dark mt-3" onClick={onDone}>
            Back to the shop
          </button>
        </div>
      </section>
    );
  }

  if (resolved.length === 0) {
    return (
      <section className="container px-3 px-md-4 py-5 text-center">
        <h2 className="h4 fw-bold">Your cart is empty</h2>
        <p className="text-secondary">Add a product before checking out.</p>
        <button type="button" className="btn btn-dark" onClick={onBack}>
          Back to the shop
        </button>
      </section>
    );
  }

  return (
    <section className="container px-3 px-md-4 py-5">
      <button type="button" className="btn btn-link text-dark p-0 mb-3" onClick={onBack}>
        ← Back to shop
      </button>
      <h2 className="h3 fw-bold mb-1">Checkout</h2>
      <p className="text-secondary mb-4">
        Demo checkout only — no real payment is processed and no data leaves your browser.
      </p>

      <div className="row g-4">
        <div className="col-lg-7">
          <form noValidate onSubmit={handleSubmit} className="card border-0 shadow-sm p-4">
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label" htmlFor="checkout-name">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={form.name}
                  onChange={update('name')}
                  autoComplete="name"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="checkout-email">
                  Email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={update('email')}
                  autoComplete="email"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>
              <div className="col-md-6">
                <label className="form-label" htmlFor="checkout-phone">
                  Phone
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                  value={form.phone}
                  onChange={update('phone')}
                  autoComplete="tel"
                  placeholder="+212 6 00 00 00 00"
                />
                {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
              </div>
              <div className="col-md-5">
                <label className="form-label" htmlFor="checkout-city">
                  City
                </label>
                <input
                  id="checkout-city"
                  className={`form-control ${errors.city ? 'is-invalid' : ''}`}
                  value={form.city}
                  onChange={update('city')}
                  autoComplete="address-level2"
                />
                {errors.city && <div className="invalid-feedback">{errors.city}</div>}
              </div>
              <div className="col-md-7">
                <label className="form-label" htmlFor="checkout-address">
                  Address
                </label>
                <input
                  id="checkout-address"
                  className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                  value={form.address}
                  onChange={update('address')}
                  autoComplete="street-address"
                />
                {errors.address && <div className="invalid-feedback">{errors.address}</div>}
              </div>
              <fieldset className="col-12">
                <legend className="form-label">Payment (demo)</legend>
                <div className="form-check">
                  <input
                    id="pay-cod"
                    type="radio"
                    className="form-check-input"
                    name="payment"
                    checked={form.payment === 'cod'}
                    onChange={() => setForm((prev) => ({ ...prev, payment: 'cod' }))}
                  />
                  <label className="form-check-label" htmlFor="pay-cod">
                    Cash on delivery
                  </label>
                </div>
                <div className="form-check">
                  <input
                    id="pay-card"
                    type="radio"
                    className="form-check-input"
                    name="payment"
                    checked={form.payment === 'card'}
                    onChange={() => setForm((prev) => ({ ...prev, payment: 'card' }))}
                  />
                  <label className="form-check-label" htmlFor="pay-card">
                    Card (demo only — no card details are collected)
                  </label>
                </div>
              </fieldset>
            </div>
            <button type="submit" className="btn btn-dark w-100 mt-4">
              Place demo order — {formatPrice(total)}
            </button>
          </form>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-sm p-4">
            <h3 className="h6 fw-bold text-uppercase mb-3">Order summary</h3>
            <ul className="list-unstyled mb-3">
              {resolved.map((line) => (
                <li
                  key={`${line.productId}__${line.size}`}
                  className="d-flex justify-content-between gap-2 py-2 border-bottom"
                >
                  <span>
                    {line.product.name}
                    <span className="text-secondary small d-block">
                      Size {line.size} × {line.qty}
                    </span>
                  </span>
                  <span className="text-nowrap">{formatPrice(line.lineTotal)}</span>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between">
              <span className="text-secondary">Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-secondary">Shipping (flat, demo)</span>
              <span>{formatPrice(SHIPPING)}</span>
            </div>
            <div className="d-flex justify-content-between fw-bold fs-5 border-top pt-2">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
