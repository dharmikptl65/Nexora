
import React, { useEffect, useState } from "react";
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
    fetchProducts();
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
    <div className="bg-light min-vh-100">
      {/* HERO SECTION */}
      <section className="container py-5">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-7">
            <span className="badge bg-dark px-3 py-2 mb-3">
              NEXORA / TECHNOLOGY
            </span>

            <h1 className="display-3 fw-bold text-dark mb-3">
              Discover Better Tech.
            </h1>

            <p className="lead text-secondary mb-4">
              Explore smartphones, laptops, tablets and accessories from a
              dynamic product collection powered by API data.
            </p>

            <div className="d-flex flex-wrap gap-2">
              <a href="#products" className="btn btn-dark px-4 py-3">
                Explore Products
                <i className="fa-solid fa-arrow-down ms-2"></i>
              </a>

              <span className="border bg-white text-dark rounded-pill px-4 py-3 d-flex align-items-center">
                <i className="fa-solid fa-bolt text-warning me-2"></i>
                Dynamic API Data
              </span>
            </div>
          </div>

          <div className="col-12 col-lg-5">
            <div className="bg-dark text-white rounded-4 p-4 p-md-5 shadow-lg">
              <p className="small text-uppercase text-secondary mb-2">
                Product Discovery
              </p>

              <h2 className="fw-bold mb-4">
                Find.
                <br />
                Compare.
                <br />
                Explore.
              </h2>

              <div className="row g-3">
                <div className="col-6">
                  <div className="border border-secondary rounded-3 p-3 h-100">
                    <h3 className="fw-bold mb-1">4</h3>
                    <small className="text-secondary">Categories</small>
                  </div>
                </div>

                <div className="col-6">
                  <div className="border border-secondary rounded-3 p-3 h-100">
                    <h3 className="fw-bold mb-1">
                      {loading ? "..." : data.length}
                    </h3>
                    <small className="text-secondary">Products</small>
                  </div>
                </div>

                <div className="col-12">
                  <div className="bg-white text-dark rounded-3 p-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-semibold">Product API</span>
                      <span
                        className={`badge ${
                          error
                            ? "text-bg-danger"
                            : loading
                              ? "text-bg-warning"
                              : "text-bg-success"
                        }`}
                      >
                        {error ? "ERROR" : loading ? "LOADING" : "CONNECTED"}
                      </span>
                    </div>

                    <small className="text-secondary">
                      Powered by DummyJSON
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="container pb-5">
        <div className="row g-3">
          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => setCategory("smartphones")}
              className={`btn w-100 bg-white border rounded-3 p-4 text-center h-100 shadow-sm ${
                category === "smartphones" ? "border-primary border-2" : ""
              }`}
            >
              <i className="fa-solid fa-mobile-screen-button fs-3 text-primary mb-3"></i>
              <h5 className="fw-bold">Smartphones</h5>
              <p className="text-secondary small mb-0">Mobile devices</p>
            </button>
          </div>

          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => setCategory("laptops")}
              className={`btn w-100 bg-white border rounded-3 p-4 text-center h-100 shadow-sm ${
                category === "laptops" ? "border-primary border-2" : ""
              }`}
            >
              <i className="fa-solid fa-laptop fs-3 text-primary mb-3"></i>
              <h5 className="fw-bold">Laptops</h5>
              <p className="text-secondary small mb-0">Powerful computers</p>
            </button>
          </div>

          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => setCategory("tablets")}
              className={`btn w-100 bg-white border rounded-3 p-4 text-center h-100 shadow-sm ${
                category === "tablets" ? "border-primary border-2" : ""
              }`}
            >
              <i className="fa-solid fa-tablet-screen-button fs-3 text-primary mb-3"></i>
              <h5 className="fw-bold">Tablets</h5>
              <p className="text-secondary small mb-0">Portable screens</p>
            </button>
          </div>

          <div className="col-6 col-md-3">
            <button
              type="button"
              onClick={() => setCategory("mobile-accessories")}
              className={`btn w-100 bg-white border rounded-3 p-4 text-center h-100 shadow-sm ${
                category === "mobile-accessories"
                  ? "border-primary border-2"
                  : ""
              }`}
            >
              <i className="fa-solid fa-headphones fs-3 text-primary mb-3"></i>
              <h5 className="fw-bold">Accessories</h5>
              <p className="text-secondary small mb-0">Useful add-ons</p>
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="container py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <p className="text-uppercase text-primary small fw-bold mb-2">
              Product Collection
            </p>

            <h2 className="display-6 fw-bold mb-2">
              Explore the latest tech.
            </h2>

            <p className="text-secondary mb-0">
              Search, filter and sort your favorite technology products.
            </p>
          </div>

          {!loading && !error && (
            <span className="badge bg-dark px-3 py-2">
              {filteredProducts.length} Products
            </span>
          )}
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-3 p-md-4">
            <div className="row g-3">
              <div className="col-12 col-md-5">
                <label className="form-label fw-semibold">
                  Search Products
                </label>

                <div className="input-group">
                  <span className="input-group-text bg-white">
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>

                  <input
                    type="search"
                    className="form-control"
                    placeholder="Search name, brand or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-12 col-md-3">
                <label className="form-label fw-semibold">Category</label>

                <select
                  className="form-select"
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

              <div className="col-12 col-md-4">
                <label className="form-label fw-semibold">Sort By</label>

                <select
                  className="form-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="default">Default Order</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Highest Rating</option>
                </select>
              </div>

              <div className="col-12">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={resetFilters}
                >
                  <i className="fa-solid fa-rotate-left me-2"></i>
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="d-flex flex-column justify-content-center align-items-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>

            <p className="text-secondary mt-3 mb-0">
              Loading products...
            </p>
          </div>
        )}

        {/* API ERROR */}
        {!loading && error && (
          <div className="alert alert-danger text-center py-5" role="alert">
            <i className="fa-solid fa-triangle-exclamation fs-1 mb-3"></i>

            <h4 className="fw-bold">Products Could Not Be Loaded</h4>

            <p>{error}</p>

            <button
              type="button"
              className="btn btn-danger"
              onClick={fetchProducts}
            >
              <i className="fa-solid fa-rotate-right me-2"></i>
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY RESULTS */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="card border-0 shadow-sm text-center">
            <div className="card-body p-5">
              <i className="fa-solid fa-box-open fs-1 text-primary mb-3"></i>

              <h4 className="fw-bold">No Products Found</h4>

              <p className="text-secondary">
                Try another search or choose a different category.
              </p>

              <button
                type="button"
                className="btn btn-dark"
                onClick={resetFilters}
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* PRODUCT LIST */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="row g-3 g-md-4">
            {filteredProducts.map((ele) => (
              <div className="col-6 col-md-4 col-lg-3" key={ele.id}>
                <div className="card border-0 shadow-sm h-100 overflow-hidden">
                  <div className="bg-white">
                    <img
                      src={ele.thumbnail || ele.images?.[0] || "https://placehold.co/500x400?text=Product"}
                      alt={ele.title}
                      className="img-fluid w-100"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/500x400?text=Product";
                      }}
                    />
                  </div>

                  <div className="card-body d-flex flex-column">
                    <div className="mb-2">
                      <span className="badge text-bg-light border text-wrap">
                        {ele.category}
                      </span>
                    </div>

                    <h5 className="card-title fw-bold">{ele.title}</h5>

                    <p className="text-secondary small mb-3">
                      {ele.brand || "Electronics"}
                    </p>

                    <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                      <span className="fw-bold fs-5">
                        ₹{Math.round(ele.price * 85)}
                      </span>

                      <span className="badge text-bg-warning">
                        <i className="fa-solid fa-star me-1"></i>
                        {ele.rating}
                      </span>
                    </div>

                    <Link
                      to={"/ElectronicsDetails/" + ele.id}
                      state={{ product: ele }}
                      className="btn btn-dark w-100 mt-auto"
                    >
                      View Details
                      <i className="fa-solid fa-arrow-right ms-2"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* WHY SECTION */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-5">
              <p className="text-info text-uppercase small fw-bold">
                Why Explore With Nexora?
              </p>

              <h2 className="display-6 fw-bold">
                Everything you need to discover tech.
              </h2>

              <p className="text-secondary mt-3">
                Browse a dynamic collection of electronics fetched directly
                from an API.
              </p>
            </div>

            <div className="col-12 col-lg-7">
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <div className="border border-secondary rounded-3 p-4 h-100">
                    <i className="fa-solid fa-bolt text-info fs-4 mb-3"></i>
                    <h5 className="fw-bold">Dynamic</h5>
                    <p className="text-secondary small mb-0">
                      Product data loads dynamically from the API.
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div className="border border-secondary rounded-3 p-4 h-100">
                    <i className="fa-solid fa-layer-group text-info fs-4 mb-3"></i>
                    <h5 className="fw-bold">Variety</h5>
                    <p className="text-secondary small mb-0">
                      Explore multiple technology categories in one place.
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div className="border border-secondary rounded-3 p-4 h-100">
                    <i className="fa-solid fa-circle-check text-info fs-4 mb-3"></i>
                    <h5 className="fw-bold">Simple</h5>
                    <p className="text-secondary small mb-0">
                      Search and sort products with ease.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="container py-5">
        <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 text-center">
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
            <i className="fa-solid fa-microchip me-2"></i>
            NEXORA TECHNOLOGY
          </span>

          <h2 className="display-6 fw-bold">Find your next device.</h2>

          <p className="text-secondary mx-auto mb-4">
            Browse the technology collection and discover something new.
          </p>

          <a href="#products" className="btn btn-dark px-4 py-3">
            Browse Products
            <i className="fa-solid fa-arrow-up ms-2"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Electronics;
