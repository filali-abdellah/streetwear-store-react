import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import QuickView from './components/QuickView.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutForm from './components/CheckoutForm.jsx';
import Footer from './components/Footer.jsx';
import { categories, products } from './data/products.js';
import { productImages } from './data/images.js';

export default function App() {
  const [view, setView] = useState('shop'); // 'shop' | 'checkout'
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const goToCheckout = () => {
    setCartOpen(false);
    setView('checkout');
    window.scrollTo({ top: 0 });
  };

  const backToShop = () => {
    setView('shop');
    window.scrollTo({ top: 0 });
  };

  return (
    <div id="top" className="d-flex flex-column min-vh-100">
      <Header onCartOpen={() => setCartOpen(true)} />

      {view === 'shop' ? (
        <main>
          <section className="hero">
            <div className="container px-3 px-md-4 py-5">
              <div className="row align-items-center g-4">
                <div className="col-md-7">
              <p className="hero-kicker text-uppercase fw-semibold mb-2">
                New season — demo drop
              </p>
              <h1 className="display-5 fw-bold mb-3">
                Built heavy.
                <br />
                Worn loud.
              </h1>
              <p className="hero-copy mb-4">
                Oversized hoodies, utility cargos and graphic tees. Browse the drop,
                pick a size and try the full cart and checkout flow — it is a front-end
                demo, so no real payment is ever taken.
              </p>
              <a href="#shop" className="btn btn-light fw-semibold">
                Shop the drop
              </a>
                </div>
                <div className="col-md-5 d-none d-md-block">
                  <img
                    className="hero-photo"
                    src={productImages['obsidian-hoodie']}
                    alt="Obsidian Oversized Hoodie"
                  />
                </div>
              </div>
            </div>
          </section>

          <ProductGrid
            products={visibleProducts}
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            search={search}
            onSearchChange={setSearch}
            onQuickView={setQuickViewProduct}
          />
        </main>
      ) : (
        <main>
          <CheckoutForm onBack={backToShop} onDone={backToShop} />
        </main>
      )}

      <Footer />

      <QuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAdded={() => setCartOpen(true)}
      />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={goToCheckout}
      />
    </div>
  );
}
