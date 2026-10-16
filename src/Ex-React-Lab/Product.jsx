import { useState, useMemo } from "react";
import { Link } from "react-router-dom";

function Product() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPriceRange, setSelectedPriceRange] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [gridCols, setGridCols] = useState(3);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  // Existing products enhanced with GetYourGuide activity metadata
  const initialProducts = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 499,
      originalPrice: 899,
      category: "Audio & Tech",
      rating: 4.8,
      reviews: 142,
      badge: "Bestseller",
      badgeType: "coral",
      delivery: "Free Delivery",
      highlights: ["Active Noise Cancellation", "30-hr battery life", "Instant pairing"],
      image:
        "https://cdn.thewirecutter.com/wp-content/media/2023/07/bluetoothheadphones-2048px-0876.jpg",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2199,
      originalPrice: 3499,
      category: "Wearables",
      rating: 4.9,
      reviews: 210,
      badge: "Top Rated",
      badgeType: "amber",
      delivery: "Express Shipping",
      highlights: ["Heart & SpO2 tracking", "AMOLED display", "Water resistant 50m"],
      image:
        "https://i.pinimg.com/236x/98/c5/3e/98c53e040c15264fa246ba747795fdb2.jpg",
    },
    {
      id: 3,
      name: "Running Shoes",
      price: 1999,
      originalPrice: 2899,
      category: "Footwear",
      rating: 4.7,
      reviews: 98,
      badge: "Trending",
      badgeType: "teal",
      delivery: "Free Returns",
      highlights: ["Ergonomic grip sole", "Breathable mesh fabric", "Shock absorption"],
      image:
        "https://content.jdmagicbox.com/comp/def_content_category/bata-shoe-stores/78128466-2846905632010181-5119491739979087872-n-bata-shoe-stores-7792-kqskt.jpg",
    },
    {
      id: 4,
      name: "Travel Backpack",
      price: 999,
      originalPrice: 1599,
      category: "Travel Gear",
      rating: 4.8,
      reviews: 86,
      badge: "Must Have",
      badgeType: "coral",
      delivery: "Free Delivery",
      highlights: ["Weatherproof exterior", "Laptop compartment", "Anti-theft zipper"],
      image:
        "https://safaribags.com/cdn/shop/files/Artboard1_ef881814-b1ab-47bb-beb9-4018e6e56be0_500x.jpg?v=1773226510",
    },
    {
      id: 5,
      name: "Classic Sunglasses",
      price: 799,
      originalPrice: 1299,
      category: "Accessories",
      rating: 4.6,
      reviews: 64,
      badge: "Popular",
      badgeType: "neutral",
      delivery: "Standard Delivery",
      highlights: ["UV400 polarized lenses", "Lightweight metal frame", "Hard case included"],
      image:
        "https://static5.lenskart.com/media/catalog/product/pro/1/thumbnail/1080x1080/9df78eab33525d08d6e5fb8d27136e95//l/i/blue-navy-full-rim-geometric-lenskart-ip-lk-s19624-polarized-sunglasses_246243dsc_2394_24_06_2026.jpg",
    },
  ];

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((product) => product.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === productId) {
            const nextQty = (item.quantity || 1) + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const categories = ["All", "Audio & Tech", "Wearables", "Footwear", "Travel Gear", "Accessories"];

  // Filter & sort products
  const filteredProducts = useMemo(() => {
    let result = initialProducts.filter((product) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);

      const matchesCat = selectedCategory === "All" || product.category === selectedCategory;

      let matchesPrice = true;
      if (selectedPriceRange === "under-1000") matchesPrice = product.price < 1000;
      else if (selectedPriceRange === "1000-2000") matchesPrice = product.price >= 1000 && product.price <= 2000;
      else if (selectedPriceRange === "over-2000") matchesPrice = product.price > 2000;

      return matchesSearch && matchesCat && matchesPrice;
    });

    result.sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0; // featured
    });

    return result;
  }, [initialProducts, search, selectedCategory, selectedPriceRange, sortBy]);

  const cartTotal = cart.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (item.quantity || 1),
    0
  );

  const cartItemCount = cart.reduce((count, item) => count + (item.quantity || 1), 0);

  return (
    <div style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
      {/* ========================================================
          SHOP HERO / HEADER (GetYourGuide Visual Hierarchy)
      ======================================================== */}
      <section
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f4f6fa 100%)",
          borderBottom: "1px solid var(--gyg-border, #e2e5eb)",
          padding: "40px 0 32px",
        }}
      >
        <div className="app-container">
          {/* Breadcrumb Navigation */}
          <div className="d-flex align-items-center gap-2 mb-3" style={{ fontSize: "13px", color: "var(--gyg-text-secondary)" }}>
            <Link to="/" style={{ color: "var(--gyg-navy)", fontWeight: 600, textDecoration: "none" }}>Home</Link>
            <i className="fa-solid fa-chevron-right" style={{ fontSize: "10px", color: "var(--gyg-text-muted)" }}></i>
            <span style={{ color: "var(--gyg-coral)", fontWeight: 700 }}>Shop &amp; Lifestyle Products</span>
          </div>

          <div className="row align-items-center justify-content-between g-4">
            <div className="col-12 col-lg-8">
              <span className="gyg-pill gyg-pill-coral mb-2">
                <i className="fa-solid fa-bag-shopping"></i>
                NEXORA STORE &amp; GEAR
              </span>

              <h1
                style={{
                  fontSize: "clamp(30px, 4vw, 48px)",
                  fontWeight: 800,
                  color: "var(--gyg-navy, #1a2b49)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  margin: "8px 0 12px",
                }}
              >
                Explore Curated <span style={{ color: "var(--gyg-coral)" }}>Lifestyle Products.</span>
              </h1>

              <p
                style={{
                  fontSize: "15px",
                  color: "var(--gyg-text-secondary, #586377)",
                  lineHeight: 1.6,
                  maxWidth: "580px",
                  margin: 0,
                }}
              >
                Top-rated headphones, smart wearables, athletic shoes, travel packs, and sunglasses.
                Instant order checkout, verified reviews, and 30-day money-back guarantee.
              </p>
            </div>

            {/* Cart Trigger Card */}
            <div className="col-12 col-lg-4 text-lg-end">
              <button
                type="button"
                className="gyg-btn-dark py-3 px-4 shadow-sm"
                onClick={() => setCartOpen(true)}
                style={{ fontSize: "15px" }}
              >
                <i className="fa-solid fa-cart-shopping text-warning me-1"></i>
                <span>View Cart Drawer</span>
                <span className="gyg-pill gyg-pill-coral py-0 px-2 ms-2" style={{ fontSize: "11px" }}>
                  {cartItemCount} item{cartItemCount === 1 ? "" : "s"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          STICKY CATEGORY FILTER RIBBON (GetYourGuide Pattern)
      ======================================================== */}
      <section className="bg-white border-bottom py-3 sticky-top" style={{ zIndex: 10, top: "72px" }}>
        <div className="app-container">
          <div className="d-flex align-items-center justify-content-between gap-3">
            {/* Scrollable category pills */}
            <div className="gyg-scroll-pills flex-grow-1 align-items-center">
              <span className="text-muted small fw-bold text-uppercase me-2 d-none d-md-inline" style={{ fontSize: "11px" }}>
                Filter:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className="border-0 rounded-pill px-3 py-2 fw-bold text-nowrap"
                    style={{
                      fontSize: "12.5px",
                      background: isActive ? "var(--gyg-navy, #1a2b49)" : "#f1f3f7",
                      color: isActive ? "#ffffff" : "var(--gyg-text-primary, #1a2b49)",
                      boxShadow: isActive ? "0 4px 12px rgba(26, 43, 73, 0.2)" : "none",
                      cursor: "pointer",
                      transition: "all 0.18s ease",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Clear filters button if active */}
            {(selectedCategory !== "All" || selectedPriceRange !== "All" || search) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedPriceRange("All");
                  setSearch("");
                }}
                className="btn btn-sm btn-outline-secondary rounded-pill px-3 fw-bold flex-shrink-0"
                style={{ fontSize: "12px" }}
              >
                <i className="fa-solid fa-rotate-left me-1"></i> Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          PRODUCTS CATALOG GRID & CONTROLS
      ======================================================== */}
      <main className="app-container py-5">
        {/* Controls Toolbar: Search, Price Filter, Sort, Density */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4 pb-2 border-bottom">
          <div>
            <span className="small text-muted fw-bold text-uppercase">
              {filteredProducts.length} Product{filteredProducts.length === 1 ? "" : "s"} Available
            </span>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            {/* Catalog Search Input */}
            <div className="position-relative" style={{ minWidth: "220px" }}>
              <i
                className="fa-solid fa-magnifying-glass position-absolute top-50 translate-middle-y ms-3 text-muted"
                style={{ fontSize: "12px" }}
              ></i>
              <input
                type="search"
                className="gyg-input ps-5 py-2"
                style={{ fontSize: "13px" }}
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Price Filter Dropdown */}
            <select
              className="form-select form-select-sm fw-semibold rounded-pill px-3 py-2 border"
              style={{ width: "auto", fontSize: "13px", color: "var(--gyg-navy)" }}
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              aria-label="Filter by price"
            >
              <option value="All">All Prices</option>
              <option value="under-1000">Under ₹1,000</option>
              <option value="1000-2000">₹1,000 - ₹2,000</option>
              <option value="over-2000">Over ₹2,000</option>
            </select>

            {/* Sort Dropdown */}
            <select
              className="form-select form-select-sm fw-semibold rounded-pill px-3 py-2 border"
              style={{ width: "auto", fontSize: "13px", color: "var(--gyg-navy)" }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured ⭐</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            {/* Grid Density Toggle */}
            <div className="btn-group btn-group-sm d-none d-lg-inline-flex" role="group">
              <button
                type="button"
                className={`btn ${gridCols === 3 ? "btn-dark" : "btn-outline-secondary"}`}
                onClick={() => setGridCols(3)}
                title="3 Columns (Spacious Cards)"
              >
                <i className="fa-solid fa-table-cells-large"></i>
              </button>
              <button
                type="button"
                className={`btn ${gridCols === 4 ? "btn-dark" : "btn-outline-secondary"}`}
                onClick={() => setGridCols(4)}
                title="4 Columns (Compact Grid)"
              >
                <i className="fa-solid fa-table-cells"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="gyg-card text-center p-5 rounded-4 shadow-sm my-4">
            <i className="fa-solid fa-bag-shopping fs-1 text-muted mb-3"></i>
            <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>No Products Found</h4>
            <p className="text-secondary mb-4">No items match your active filters or search terms.</p>
            <button
              type="button"
              className="gyg-btn-primary"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedPriceRange("All");
                setSearch("");
              }}
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* ========================================================
            PRODUCT ACTIVITY CARDS (GetYourGuide Card Anatomy)
        ======================================================== */}
        <div className="row g-4">
          {filteredProducts.map((product) => {
            const isAdded = cart.some((item) => item.id === product.id);
            const inWishlist = wishlist.includes(product.id);
            const colClass = gridCols === 4 ? "col-12 col-sm-6 col-lg-4 col-xl-3" : "col-12 col-md-6 col-lg-4";

            return (
              <div className={colClass} key={product.id}>
                <div className="gyg-activity-card">
                  {/* Media Container with Image & Badges */}
                  <div
                    className="position-relative overflow-hidden"
                    style={{ height: "230px", backgroundColor: "#f8fafc" }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.4s ease",
                      }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/600x400/1a2b49/ffffff?text=Product+Gear";
                      }}
                    />

                    {/* Gradient Overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(to bottom, rgba(15,23,42,0.15) 0%, transparent 40%, rgba(15,23,42,0.55) 100%)",
                        pointerEvents: "none",
                      }}
                    />

                    {/* Top-Left: Category / Bestseller Badge */}
                    <span
                      className={`gyg-pill gyg-pill-${product.badgeType || "coral"} position-absolute top-0 start-0 m-3 z-2`}
                      style={{ fontSize: "10.5px", background: "rgba(255,255,255,0.95)" }}
                    >
                      {product.badge}
                    </span>

                    {/* Top-Right: Wishlist Heart Button */}
                    <button
                      type="button"
                      className={`gyg-favorite-btn ${inWishlist ? "active" : ""}`}
                      aria-label="Save to wishlist"
                      onClick={() => toggleWishlist(product.id)}
                      title={inWishlist ? "Saved in wishlist" : "Save to wishlist"}
                    >
                      <i className={`fa-heart ${inWishlist ? "fa-solid" : "fa-regular"}`}></i>
                    </button>

                    {/* Bottom-Left: Delivery Pill */}
                    <span
                      className="gyg-food-pill-dark position-absolute bottom-0 start-0 m-3 z-2"
                      style={{ fontSize: "11px" }}
                    >
                      <i className="fa-solid fa-truck-fast text-warning me-1"></i>
                      {product.delivery}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
                    {/* Category Eyebrow & Social Proof */}
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "var(--gyg-coral, #ff5533)",
                        }}
                      >
                        {product.category}
                      </span>

                      <div className="gyg-rating">
                        <i className="fa-solid fa-star text-warning"></i>
                        <span className="fw-bold" style={{ color: "var(--gyg-navy)" }}>{product.rating}</span>
                        <span className="small text-muted">({product.reviews})</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3
                      style={{
                        fontWeight: 800,
                        fontSize: "16.5px",
                        color: "var(--gyg-navy)",
                        lineHeight: 1.35,
                        marginBottom: "10px",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                        minHeight: "44px",
                      }}
                      title={product.name}
                    >
                      {product.name}
                    </h3>

                    {/* GetYourGuide Feature Bullets */}
                    <div className="d-flex flex-column gap-1 mb-3">
                      {product.highlights.slice(0, 2).map((highlight, idx) => (
                        <div key={idx} className="small text-muted d-flex align-items-center gap-2" style={{ fontSize: "12px" }}>
                          <i className="fa-solid fa-check text-success" style={{ fontSize: "10px" }}></i>
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price & Action Footer */}
                    <div
                      className="d-flex justify-content-between align-items-end mt-auto pt-3 border-top"
                      style={{ borderColor: "var(--gyg-border-subtle, #edf0f5)" }}
                    >
                      <div>
                        {product.originalPrice && (
                          <span
                            className="text-decoration-line-through text-muted small d-block"
                            style={{ fontSize: "12px" }}
                          >
                            ₹{product.originalPrice}
                          </span>
                        )}
                        <div
                          style={{
                            fontSize: "20px",
                            fontWeight: 800,
                            color: "var(--gyg-navy)",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          ₹{product.price}
                        </div>
                        <span className="small text-muted" style={{ fontSize: "11px" }}>
                          taxes incl.
                        </span>
                      </div>

                      {!isAdded ? (
                        <button
                          type="button"
                          className="gyg-btn-primary"
                          style={{ padding: "8px 18px", fontSize: "13px" }}
                          onClick={() => addToCart(product)}
                        >
                          <i className="fa-solid fa-cart-plus me-1"></i> Add to Cart
                        </button>
                      ) : (
                        <div className="d-flex align-items-center gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-success rounded-pill fw-bold"
                            onClick={() => setCartOpen(true)}
                            style={{ fontSize: "12px", padding: "6px 12px" }}
                          >
                            <i className="fa-solid fa-check me-1"></i> In Cart
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger rounded-circle p-1"
                            onClick={() => removeFromCart(product.id)}
                            style={{ width: "28px", height: "28px" }}
                            title="Remove from cart"
                          >
                            <i className="fa-solid fa-trash" style={{ fontSize: "11px" }}></i>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* ========================================================
          SLIDE-OVER CART DRAWER (GetYourGuide Cart Pattern)
      ======================================================== */}
      {cartOpen && (
        <>
          {/* Backdrop */}
          <div
            className="position-fixed top-0 start-0 w-100 h-100"
            style={{
              backgroundColor: "rgba(26, 43, 73, 0.45)",
              backdropFilter: "blur(4px)",
              zIndex: 1070,
            }}
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer Panel */}
          <div
            className="position-fixed top-0 end-0 h-100 bg-white shadow-lg d-flex flex-column"
            style={{
              width: "420px",
              maxWidth: "92vw",
              zIndex: 1080,
              transition: "transform 0.3s ease",
            }}
          >
            {/* Drawer Header */}
            <div className="p-4 border-bottom d-flex align-items-center justify-content-between">
              <div>
                <h5 style={{ fontWeight: 800, color: "var(--gyg-navy)", margin: 0 }}>
                  Your Shopping Cart
                </h5>
                <small className="text-muted">{cartItemCount} item{cartItemCount === 1 ? "" : "s"} selected</small>
              </div>
              <button
                type="button"
                className="btn-close"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart drawer"
              ></button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow-1 p-4 overflow-auto">
              {cart.length === 0 ? (
                <div className="text-center py-5">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ width: "64px", height: "64px", background: "var(--gyg-surface-subtle)" }}
                  >
                    <i className="fa-solid fa-cart-shopping fs-3 text-muted"></i>
                  </div>
                  <h6 className="fw-bold text-dark">Your cart is currently empty</h6>
                  <p className="text-muted small">Explore products from our catalog and add them to your cart.</p>
                  <button
                    type="button"
                    className="gyg-btn-primary mt-2"
                    onClick={() => setCartOpen(false)}
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="d-flex flex-column gap-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-3 border d-flex gap-3 align-items-center"
                      style={{ background: "#ffffff" }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="rounded-2"
                        style={{ width: "64px", height: "64px", objectFit: "cover" }}
                      />

                      <div className="flex-grow-1" style={{ minWidth: 0 }}>
                        <h6 className="fw-bold mb-1 text-truncate" style={{ fontSize: "14px", color: "var(--gyg-navy)" }}>
                          {item.name}
                        </h6>
                        <div className="d-flex align-items-center gap-2">
                          <span style={{ fontSize: "14px", fontWeight: 800, color: "var(--gyg-coral)" }}>
                            ₹{item.price}
                          </span>
                          <span className="small text-muted">x {item.quantity || 1}</span>
                        </div>

                        {/* Quantity Controls */}
                        <div className="d-flex align-items-center gap-2 mt-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-light border py-0 px-2 fw-bold"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            -
                          </button>
                          <span className="small fw-bold">{item.quantity || 1}</span>
                          <button
                            type="button"
                            className="btn btn-sm btn-light border py-0 px-2 fw-bold"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="btn btn-sm text-danger border-0"
                        onClick={() => removeFromCart(item.id)}
                        title="Remove item"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Drawer Footer & Checkout */}
            {cart.length > 0 && (
              <div className="p-4 border-top bg-light">
                <div className="d-flex justify-content-between mb-1">
                  <span className="text-muted small">Subtotal</span>
                  <strong className="text-dark">₹{cartTotal.toLocaleString()}</strong>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted small">Shipping</span>
                  <span className="text-success fw-bold small">FREE</span>
                </div>
                <div className="d-flex justify-content-between mb-3 pt-2 border-top">
                  <span className="fw-bold text-dark">Estimated Total</span>
                  <strong className="fs-5" style={{ color: "var(--gyg-navy)" }}>
                    ₹{cartTotal.toLocaleString()}
                  </strong>
                </div>

                <button
                  type="button"
                  className="gyg-btn-primary w-100 py-3 justify-content-center"
                  style={{ fontSize: "15px" }}
                  onClick={() => {
                    setOrderPlaced(true);
                    setCart([]);
                    setCartOpen(false);
                  }}
                >
                  Proceed to Checkout
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Order Placed Toast / Modal */}
      {orderPlaced && (
        <div
          className="position-fixed top-50 start-50 translate-middle bg-white p-4 p-md-5 rounded-4 shadow-lg text-center"
          style={{ zIndex: 1100, width: "90%", maxWidth: "420px" }}
        >
          <div
            className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
            style={{ width: "64px", height: "64px", background: "#ecfdf5", color: "#10b981" }}
          >
            <i className="fa-solid fa-circle-check fs-2"></i>
          </div>
          <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>Order Confirmed!</h4>
          <p className="text-muted small mb-4">
            Thank you for shopping with Nexora. Your order confirmation and tracking details are on their way.
          </p>
          <button
            type="button"
            className="gyg-btn-primary w-100"
            onClick={() => setOrderPlaced(false)}
          >
            Continue Browsing
          </button>
        </div>
      )}
    </div>
  );
}

export default Product;