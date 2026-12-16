import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, categories, activeCategory, onCategoryChange, search, onSearchChange, onQuickView }) {
  return (
    <section className="collection" id="shop">
      <div className="section-head" data-reveal>
        <h2>FEATURED COLLECTION</h2><span className="head-line" />
        <span className="view-all">VIEW ALL →</span>
      </div>
      <div className="shop-tools" data-reveal>
        <div className="cat-pills">
          {categories.map((c) => (
            <button key={c} type="button" className={c === activeCategory ? 'pill active' : 'pill'}
              onClick={() => onCategoryChange(c)}>{c}</button>
          ))}
        </div>
        <input className="search-input" placeholder="Search the drop…" value={search}
          onChange={(e) => onSearchChange(e.target.value)} aria-label="Search products" />
      </div>
      {products.length === 0 ? (
        <p className="empty-note">Nothing matches — try another category or search.</p>
      ) : (
        <div className="product-row">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onQuickView={onQuickView} />
          ))}
        </div>
      )}
    </section>
  );
}
