import ProductCard from './ProductCard.jsx';

export default function ProductGrid({
  products,
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
  onQuickView,
}) {
  return (
    <section id="shop" className="container px-3 px-md-4 py-5">
      <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3 mb-4">
        <div>
          <h2 className="h3 fw-bold mb-1">Latest drop</h2>
          <p className="text-secondary mb-0">
            {products.length} product{products.length === 1 ? '' : 's'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            {search.trim() ? ` matching “${search.trim()}”` : ''}
          </p>
        </div>
        <div className="search-box">
          <label className="visually-hidden" htmlFor="product-search">
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            className="form-control"
            placeholder="Search hoodies, cargos…"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`btn btn-sm rounded-pill ${
              category === activeCategory ? 'btn-dark' : 'btn-outline-dark'
            }`}
            aria-pressed={category === activeCategory}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="empty-state text-center py-5">
          <p className="h5 fw-semibold">Nothing matches that search.</p>
          <p className="text-secondary mb-3">Try a different keyword or category.</p>
          <button
            type="button"
            className="btn btn-outline-dark btn-sm"
            onClick={() => {
              onSearchChange('');
              onCategoryChange('All');
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="row g-3 g-md-4">
          {products.map((product) => (
            <div key={product.id} className="col-6 col-md-4 col-lg-3">
              <ProductCard product={product} onQuickView={onQuickView} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
