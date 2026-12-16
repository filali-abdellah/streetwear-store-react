import { brandLogo } from '../data/images.js';

export default function Footer() {
  return (
    <footer id="about" className="site-footer mt-auto">
      <div className="container px-3 px-md-4 py-5">
        <div className="row g-4">
          <div className="col-md-6">
            <p className="brand mb-2 d-flex align-items-center gap-2">
              <img className="brand-logo" src={brandLogo} alt="Monolith Supply logo" />
              <span>
                MONOLITH<span className="brand-accent"> SUPPLY</span>
              </span>
            </p>
            <p className="text-secondary small mb-0">
              A demo streetwear storefront built with React, JavaScript and Bootstrap.
              Checkout is a front-end demo only — no real orders or payments are processed.
            </p>
          </div>
          <div className="col-md-3">
            <p className="fw-semibold mb-2">Shop</p>
            <ul className="list-unstyled small">
              <li>
                <a className="footer-link" href="#shop">
                  Latest drop
                </a>
              </li>
              <li>
                <a className="footer-link" href="#top">
                  Back to top
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <p className="fw-semibold mb-2">Author</p>
            <ul className="list-unstyled small">
              <li>Filali Abdellah</li>
              <li>
                <a
                  className="footer-link"
                  href="https://github.com/filali-abdellah"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  className="footer-link"
                  href="https://www.fiverr.com/filaliabdel1"
                  target="_blank"
                  rel="noreferrer"
                >
                  Fiverr
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="text-secondary small border-top pt-3 mt-4 mb-0">
          © 2026 Filali Abdellah — portfolio project, MIT licensed.
        </p>
      </div>
    </footer>
  );
}
