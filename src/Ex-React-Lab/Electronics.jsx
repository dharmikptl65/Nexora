import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Electronics() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  // FETCH PRODUCTS
  const fetchProducts = () => {
    setLoading(true);
    setError("");

    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load products. Please try again.");
        }
        return res.json();
      })
      .then((result) => {
        const allowedCategories = [
          "smartphones",
          "laptops",
          "tablets",
          "mobile-accessories",
        ];

        const products = result.products.filter((product) =>
          allowedCategories.includes(product.category)
        );

        setData(products);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong while loading products.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load products. Please try again.");
        }
        return res.json();
      })
      .then((result) => {
        const allowedCategories = [
          "smartphones",
          "laptops",
          "tablets",
          "mobile-accessories",
        ];

        const products = result.products.filter((product) =>
          allowedCategories.includes(product.category)
        );

        setData(products);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong while loading products.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // FILTER PRODUCTS
  let filteredProducts = data.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(search.toLowerCase()) ||
      (product.brand || "").toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // SORT PRODUCTS
  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  } else if (sort === "rating") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.rating - a.rating
    );
  }

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setSort("default");
  };

  return (
    <div style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
      {/* ========================================================
          HERO: GetYourGuide Visual Structure
      ======================================================== */}
      <section className="bg-white border-bottom py-5">
        <div className="app-container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-7">
              <span className="gyg-pill gyg-pill-coral mb-3">
                <i className="fa-solid fa-laptop"></i>
                NEXORA / TECHNOLOGY
              </span>

              <h1
                style={{
                  fontSize: "clamp(34px, 5vw, 56px)",
                  fontWeight: 800,
                  color: "var(--gyg-navy)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  marginBottom: "16px",
                }}
              >
                Discover <span style={{ color: "var(--gyg-coral)" }}>Better Tech.</span>
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  color: "var(--gyg-text-secondary)",
                  lineHeight: 1.7,
                  maxWidth: "540px",
                  marginBottom: "28px",
                }}
              >
                Explore smartphones, laptops, tablets and accessories from a
                curated product collection powered by real-time API data.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <a href="#products" className="gyg-btn-primary">
                  Explore Products
                  <i className="fa-solid fa-arrow-down"></i>
                </a>

                <span className="gyg-pill gyg-pill-neutral" style={{ padding: "10px 18px", fontSize: "13px" }}>
                  <i className="fa-solid fa-bolt text-warning me-2"></i>
                  Live API Data
                </span>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div
                className="p-4 rounded-4"
                style={{
                  background: "linear-gradient(135deg, #1a2b49 0%, #294472 100%)",
                  color: "#ffffff",
                  boxShadow: "0 14px 36px rgba(26, 43, 73, 0.12)",
                }}
              >
                <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "0.1em", color: "#a6b2c4" }}>
                  PRODUCT DISCOVERY
                </span>

                <h3 style={{ color: "#ffffff", fontWeight: 800, margin: "6px 0 16px" }}>
                  Find. Compare. Explore.
                </h3>

                <div className="row g-2">
                  <div className="col-6">
                    <div
                      className="p-3 rounded-3"
                      style={{ background: "rgba(255, 255, 255, 0.08)" }}
                    >
                      <h3 style={{ color: "#ffffff", fontWeight: 800, margin: "0 0 2px" }}>4</h3>
                      <small style={{ color: "#a6b2c4", fontSize: "11.5px" }}>Categories</small>
                    </div>
                  </div>

                  <div className="col-6">
                    <div
                      className="p-3 rounded-3"
                      style={{ background: "rgba(255, 255, 255, 0.08)" }}
                    >
                      <h3 style={{ color: "#ffffff", fontWeight: 800, margin: "0 0 2px" }}>
                        {loading ? "..." : data.length}
                      </h3>
                      <small style={{ color: "#a6b2c4", fontSize: "11.5px" }}>Products</small>
                    </div>
                  </div>

                  <div className="col-12 mt-2">
                    <div
                      className="p-3 rounded-3 d-flex justify-content-between align-items-center"
                      style={{ background: "#ffffff", color: "var(--gyg-navy)" }}
                    >
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "13.5px" }}>Product API</div>
                        <small style={{ color: "var(--gyg-text-secondary)", fontSize: "11.5px" }}>
                          Powered by DummyJSON
                        </small>
                      </div>

                      <span
                        className={`gyg-pill ${
                          error
                            ? "gyg-pill-coral"
                            : loading
                            ? "gyg-pill-amber"
                            : "gyg-pill-teal"
                        } py-1 px-2`}
                        style={{ fontSize: "10px" }}
                      >
                        {error ? "ERROR" : loading ? "LOADING" : "CONNECTED"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          CATEGORY PILL SELECTOR STRIP
      ======================================================== */}
      <section className="bg-white border-bottom py-3">
        <div className="app-container">
          <div className="gyg-scroll-pills">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`gyg-category-pill ${category === "all" ? "active" : ""}`}
              style={{ border: "1px solid var(--gyg-border)", cursor: "pointer", background: category === "all" ? "var(--gyg-coral-subtle)" : "#fff", color: category === "all" ? "var(--gyg-coral)" : "inherit" }}
            >
              <i className="fa-solid fa-layer-group"></i> All Tech
            </button>

            <button
              type="button"
              onClick={() => setCategory("smartphones")}
              className={`gyg-category-pill ${category === "smartphones" ? "active" : ""}`}
              style={{ border: "1px solid var(--gyg-border)", cursor: "pointer", background: category === "smartphones" ? "var(--gyg-coral-subtle)" : "#fff", color: category === "smartphones" ? "var(--gyg-coral)" : "inherit" }}
            >
              <i className="fa-solid fa-mobile-screen-button"></i> Smartphones
            </button>

            <button
              type="button"
              onClick={() => setCategory("laptops")}
              className={`gyg-category-pill ${category === "laptops" ? "active" : ""}`}
              style={{ border: "1px solid var(--gyg-border)", cursor: "pointer", background: category === "laptops" ? "var(--gyg-coral-subtle)" : "#fff", color: category === "laptops" ? "var(--gyg-coral)" : "inherit" }}
            >
              <i className="fa-solid fa-laptop"></i> Laptops
            </button>

            <button
              type="button"
              onClick={() => setCategory("tablets")}
              className={`gyg-category-pill ${category === "tablets" ? "active" : ""}`}
              style={{ border: "1px solid var(--gyg-border)", cursor: "pointer", background: category === "tablets" ? "var(--gyg-coral-subtle)" : "#fff", color: category === "tablets" ? "var(--gyg-coral)" : "inherit" }}
            >
              <i className="fa-solid fa-tablet-screen-button"></i> Tablets
            </button>

            <button
              type="button"
              onClick={() => setCategory("mobile-accessories")}
              className={`gyg-category-pill ${category === "mobile-accessories" ? "active" : ""}`}
              style={{ border: "1px solid var(--gyg-border)", cursor: "pointer", background: category === "mobile-accessories" ? "var(--gyg-coral-subtle)" : "#fff", color: category === "mobile-accessories" ? "var(--gyg-coral)" : "inherit" }}
            >
              <i className="fa-solid fa-headphones"></i> Accessories
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          PRODUCTS GRID & SEARCH / FILTER CONTROLS
      ======================================================== */}
      <section id="products" className="py-5">
        <div className="app-container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <div>
              <span className="gyg-section-kicker">PRODUCT COLLECTION</span>
              <h2 className="gyg-section-title">Explore the Latest Tech</h2>
              <p className="gyg-section-desc">
                Browse products by category, rating, pricing and specifications.
              </p>
            </div>

            <span className="gyg-pill gyg-pill-neutral" style={{ padding: "8px 14px" }}>
              <i className="fa-solid fa-circle text-success me-1" style={{ fontSize: "8px" }}></i>
              {filteredProducts.length} Products Found
            </span>
          </div>

          {/* Filter Bar Controls */}
          <div
            className="p-3 rounded-4 mb-4"
            style={{
              background: "#ffffff",
              border: "1px solid var(--gyg-border, #e2e5eb)",
              boxShadow: "0 2px 8px rgba(26, 43, 73, 0.04)",
            }}
          >
            <div className="row g-2 align-items-center">
              <div className="col-12 col-md-5">
                <div className="position-relative">
                  <i
                    className="fa-solid fa-magnifying-glass position-absolute top-50 translate-middle-y ms-3"
                    style={{ color: "var(--gyg-text-muted)" }}
                  ></i>
                  <input
                    type="search"
                    className="gyg-input ps-5"
                    placeholder="Search by title, brand, category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-6 col-md-3">
                <select
                  className="gyg-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  <option value="smartphones">Smartphones</option>
                  <option value="laptops">Laptops</option>
                  <option value="tablets">Tablets</option>
                  <option value="mobile-accessories">Accessories</option>
                </select>
              </div>

              <div className="col-6 col-md-2">
                <select
                  className="gyg-input"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="default">Default Sort</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

              <div className="col-12 col-md-2">
                <button
                  type="button"
                  className="gyg-btn-outline w-100"
                  style={{ padding: "11px 16px" }}
                  onClick={resetFilters}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" style={{ width: "2.5rem", height: "2.5rem" }}></div>
              <p className="text-muted mt-3">Loading electronic products...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="alert alert-danger rounded-3 p-4">
              <i className="fa-solid fa-triangle-exclamation me-2"></i>
              {error}
              <button
                type="button"
                className="btn btn-outline-danger btn-sm ms-3"
                onClick={fetchProducts}
              >
                Retry
              </button>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && filteredProducts.length === 0 && (
            <div className="gyg-card text-center p-5">
              <i className="fa-solid fa-box-open fs-1 text-muted mb-3"></i>
              <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>No Products Found</h4>
              <p className="text-secondary mb-4">
                No electronic items matched your current filters.
              </p>
              <div>
                <button type="button" className="gyg-btn-primary" onClick={resetFilters}>
                  Clear Filters
                </button>
              </div>
            </div>
          )}

          {/* Product Cards Grid */}
          {!loading && filteredProducts.length > 0 && (
            <div className="row g-3 g-md-4">
              {filteredProducts.map((product) => (
                <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                  <div className="gyg-activity-card">
                    <div className="gyg-card-media position-relative">
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://placehold.co/400x300?text=Product";
                        }}
                      />

                      <span
                        className="gyg-pill gyg-pill-neutral position-absolute top-0 start-0 m-3"
                        style={{ fontSize: "10px", background: "rgba(255,255,255,0.92)" }}
                      >
                        {product.category}
                      </span>

                      {product.discountPercentage && (
                        <span
                          className="gyg-pill gyg-pill-coral position-absolute bottom-0 start-0 m-3"
                          style={{ fontSize: "10px", padding: "2px 8px" }}
                        >
                          -{Math.round(product.discountPercentage)}%
                        </span>
                      )}

                      <button
                        type="button"
                        className="gyg-favorite-btn"
                        aria-label="Add to wishlist"
                      >
                        <i className="fa-regular fa-heart"></i>
                      </button>
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <div className="d-flex align-items-center justify-content-between mb-1">
                        <span style={{ fontSize: "12px", color: "var(--gyg-text-muted)", fontWeight: 600 }}>
                          {product.brand || "Tech"}
                        </span>
                        <div className="gyg-rating">
                          <i className="fa-solid fa-star"></i>
                          <span>{product.rating || "New"}</span>
                          <span className="gyg-rating-count">({product.stock || 12} left)</span>
                        </div>
                      </div>

                      <h6
                        style={{
                          fontWeight: 700,
                          fontSize: "15px",
                          color: "var(--gyg-navy)",
                          lineHeight: 1.35,
                          marginBottom: "16px",
                        }}
                        className="text-truncate"
                        title={product.title}
                      >
                        {product.title}
                      </h6>

                      <div className="d-flex justify-content-between align-items-end mt-auto pt-2 border-top" style={{ borderColor: "var(--gyg-border-subtle)" }}>
                        <div>
                          <span className="gyg-price-label">Price from</span>
                          <span className="gyg-price-value">
                            ${Number(product.price).toFixed(2)}
                          </span>
                        </div>

                        <Link
                          to={"/ElectronicsDetails/" + product.id}
                          className="gyg-btn-primary"
                          style={{ padding: "6px 14px", fontSize: "12px" }}
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          BOTTOM CTA
      ======================================================== */}
      <section className="py-5" style={{ background: "var(--gyg-navy, #1a2b49)", color: "#ffffff" }}>
        <div className="app-container text-center">
          <span className="gyg-pill gyg-pill-coral mb-3" style={{ background: "rgba(255, 85, 51, 0.2)" }}>
            TECHNOLOGY MARKETPLACE
          </span>

          <h2 style={{ fontSize: "clamp(26px, 3.6vw, 42px)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em" }}>
            Ready to upgrade your <span style={{ color: "var(--gyg-coral)" }}>tech?</span>
          </h2>

          <p style={{ color: "#c3cedd", maxWidth: "560px", margin: "12px auto 24px", lineHeight: 1.7, fontSize: "15px" }}>
            Explore verified devices, compare specs and make informed technology choices with Nexora.
          </p>

          <a href="#products" className="gyg-btn-primary">
            Browse All Electronics
            <i className="fa-solid fa-arrow-up"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Electronics;
