import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [students, setStudents] = useState([]);

  const [productCount, setProductCount] = useState(0);
  const [recipeCount, setRecipeCount] = useState(0);

  const [productLoading, setProductLoading] = useState(true);
  const [recipeLoading, setRecipeLoading] = useState(true);
  const [studentLoading, setStudentLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=4")
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        setProducts(data.products || []);
        setProductCount(data.total || 0);
      })
      .catch(() => setError("Products could not be loaded."))
      .finally(() => setProductLoading(false));

    fetch("https://dummyjson.com/recipes?limit=4")
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => {
        setRecipes(data.recipes || []);
        setRecipeCount(data.total || 0);
      })
      .catch(() => setError("Recipes could not be loaded."))
      .finally(() => setRecipeLoading(false));

    fetch("https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata")
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => setStudents(Array.isArray(data) ? data : []))
      .catch(() => setError("Student data could not be loaded."))
      .finally(() => setStudentLoading(false));
  }, []);

  const categories = [
    {
      title: "Electronics",
      subtitle: "Technology & Gadgets",
      description:
        "Explore smartphones, laptops and useful everyday technology.",
      icon: "fa-solid fa-laptop",
      color: "#ff5533",
      background: "#fff1ed",
      link: "/Electronics",
      count: productCount,
      unit: "Products",
    },
    {
      title: "Food & Recipes",
      subtitle: "Discover Something Delicious",
      description:
        "Find food inspiration and explore recipes for your next meal.",
      icon: "fa-solid fa-utensils",
      color: "#ea580c",
      background: "#fff4e8",
      link: "/Food",
      count: recipeCount,
      unit: "Recipes",
    },
    {
      title: "Student Management",
      subtitle: "Your Data, Organized",
      description:
        "View and manage student records through one convenient page.",
      icon: "fa-solid fa-user-graduate",
      color: "#059669",
      background: "#e8f8f1",
      link: "/Crud",
      count: students.length,
      unit: "Records",
    },
  ];

  const stats = [
    {
      label: "Total Products",
      value: productCount,
      icon: "fa-solid fa-box-open",
      color: "var(--gyg-coral, #ff5533)",
      background: "var(--gyg-coral-subtle, #fff1ed)",
    },
    {
      label: "Food Recipes",
      value: recipeCount,
      icon: "fa-solid fa-bowl-food",
      color: "#ea580c",
      background: "#fff4e8",
    },
    {
      label: "Student Records",
      value: students.length,
      icon: "fa-solid fa-users",
      color: "#059669",
      background: "#e8f8f1",
    },
    {
      label: "Main Categories",
      value: "03",
      icon: "fa-solid fa-layer-group",
      color: "#0071eb",
      background: "#edf5ff",
    },
  ];

  const loading = productLoading || recipeLoading || studentLoading;

  return (
    <div className="nexora-discover-page" style={{ background: "#ffffff", minHeight: "100vh" }}>
      <style>{`
        /* GetYourGuide Homepage Visual Architecture */
        .gyg-hero-wrap {
          background: #ffffff;
          border-bottom: 1px solid var(--gyg-border, #e2e5eb);
          padding: 48px 0 56px;
        }

        .gyg-hero-title {
          font-size: clamp(38px, 5.2vw, 64px);
          font-weight: 800;
          color: var(--gyg-navy, #1a2b49);
          line-height: 1.08;
          letter-spacing: -0.04em;
          margin-bottom: 20px;
        }

        .gyg-hero-title span {
          color: var(--gyg-coral, #ff5533);
        }

        .gyg-hero-lead {
          font-size: 17px;
          line-height: 1.7;
          color: var(--gyg-text-secondary, #586377);
          max-width: 540px;
          margin-bottom: 32px;
        }

        .gyg-metric-divider {
          width: 1px;
          height: 38px;
          background-color: var(--gyg-border, #e2e5eb);
        }

        /* Activity Card (Product Card) */
        .gyg-activity-card {
          background: #ffffff;
          border: 1px solid var(--gyg-border, #e2e5eb);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(26, 43, 73, 0.05);
          transition: all 0.22s cubic-bezier(0.2, 0, 0, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .gyg-activity-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(26, 43, 73, 0.10);
          border-color: #cbd5e1;
        }

        .gyg-card-media {
          position: relative;
          width: 100%;
          height: 200px;
          background: #f7f9fc;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .gyg-card-media img {
          max-height: 85%;
          max-width: 85%;
          object-fit: contain;
          transition: transform 0.3s ease;
        }

        .gyg-activity-card:hover .gyg-card-media img {
          transform: scale(1.05);
        }

        .gyg-recipe-media {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
          background: #f1f4f8;
        }

        .gyg-recipe-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .gyg-activity-card:hover .gyg-recipe-media img {
          transform: scale(1.05);
        }

        .gyg-favorite-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.9);
          border: none;
          color: var(--gyg-navy, #1a2b49);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.15s ease;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
          z-index: 2;
        }

        .gyg-favorite-btn:hover {
          color: var(--gyg-coral, #ff5533);
          transform: scale(1.1);
        }

        /* Overview panel card */
        .gyg-overview-panel {
          background: #ffffff;
          border: 1px solid var(--gyg-border, #e2e5eb);
          border-radius: 20px;
          box-shadow: 0 14px 36px rgba(26, 43, 73, 0.08);
          padding: 24px;
        }

        .gyg-category-row-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid var(--gyg-border-subtle, #edf0f5);
          text-decoration: none;
          margin-bottom: 8px;
          transition: all 0.18s ease;
        }

        .gyg-category-row-item:hover {
          background: var(--gyg-coral-subtle, #fff1ed);
          border-color: #ffd2c8;
          transform: translateX(3px);
        }

        /* Responsive */
        @media (max-width: 991.98px) {
          .gyg-hero-wrap {
            padding: 32px 0 40px;
          }
          .gyg-hero-title {
            font-size: 38px;
          }
        }
      `}</style>

      {/* ========================================================
          HERO SECTION: GetYourGuide Editorial Style
      ======================================================== */}
      <section className="gyg-hero-wrap">
        <div className="app-container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-7">
              <div className="gyg-pill gyg-pill-coral mb-3">
                <i className="fa-solid fa-sparkles"></i>
                WELCOME TO NEXORA
              </div>

              <h1 className="gyg-hero-title">
                A Smarter Way
                <br />
                to Explore <span>Everything.</span>
              </h1>

              <p className="gyg-hero-lead">
                One simple platform for discovering technology, finding recipes
                and organizing student information. Everything you need, all in
                one place.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <a href="#explore" className="gyg-btn-primary">
                  Explore Now
                  <i className="fa-solid fa-arrow-right"></i>
                </a>

                <Link to="/Signup" className="gyg-btn-outline">
                  <i className="fa-regular fa-user"></i>
                  Get Started
                </Link>
              </div>

              {/* Key Metrics Counter Strip */}
              <div className="d-flex align-items-center gap-4 mt-5 pt-2">
                <div>
                  <div
                    style={{
                      fontSize: "26px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {loading ? "..." : productCount}
                    <span style={{ color: "var(--gyg-coral)" }}>+</span>
                  </div>
                  <small style={{ color: "var(--gyg-text-secondary)", fontWeight: 500 }}>
                    Products
                  </small>
                </div>

                <div className="gyg-metric-divider"></div>

                <div>
                  <div
                    style={{
                      fontSize: "26px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {loading ? "..." : recipeCount}
                    <span style={{ color: "var(--gyg-coral)" }}>+</span>
                  </div>
                  <small style={{ color: "var(--gyg-text-secondary)", fontWeight: 500 }}>
                    Recipes
                  </small>
                </div>

                <div className="gyg-metric-divider"></div>

                <div>
                  <div
                    style={{
                      fontSize: "26px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {loading ? "..." : students.length}
                  </div>
                  <small style={{ color: "var(--gyg-text-secondary)", fontWeight: 500 }}>
                    Students
                  </small>
                </div>
              </div>
            </div>

            {/* Right Overview Panel Card */}
            <div className="col-12 col-lg-5">
              <div className="gyg-overview-panel">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: "var(--gyg-text-muted)",
                        textTransform: "uppercase",
                      }}
                    >
                      YOUR WORKSPACE
                    </span>
                    <h4
                      style={{
                        fontSize: "20px",
                        fontWeight: 800,
                        color: "var(--gyg-navy)",
                        marginTop: "4px",
                        marginBottom: 0,
                      }}
                    >
                      Quick Overview
                    </h4>
                  </div>

                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "var(--gyg-coral-subtle)",
                      color: "var(--gyg-coral)",
                    }}
                  >
                    <i className="fa-solid fa-chart-simple fs-5"></i>
                  </div>
                </div>

                {/* Nexora activity highlight card */}
                <div
                  className="rounded-3 p-3 mb-3"
                  style={{
                    background: "var(--gyg-surface-subtle, #f1f4f8)",
                    border: "1px solid var(--gyg-border-subtle, #edf0f5)",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 800,
                          color: "var(--gyg-text-muted)",
                          letterSpacing: "0.08em",
                        }}
                      >
                        YOUR NEXORA ACTIVITY
                      </span>
                      <h5
                        style={{
                          fontSize: "17px",
                          fontWeight: 800,
                          color: "var(--gyg-navy)",
                          margin: "4px 0 2px",
                        }}
                      >
                        {loading ? "Loading..." : "All in one place"}
                      </h5>
                      <small style={{ color: "var(--gyg-text-secondary)", fontSize: "12px" }}>
                        Your main sections at a glance.
                      </small>
                    </div>

                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "46px",
                        height: "46px",
                        background: "#ffffff",
                        color: "var(--gyg-coral)",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }}
                    >
                      <i className="fa-solid fa-wand-magic-sparkles"></i>
                    </div>
                  </div>
                </div>

                {/* Categories items list */}
                {categories.map((item) => (
                  <Link to={item.link} key={item.title} className="gyg-category-row-item">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "42px",
                        height: "42px",
                        background: item.background,
                        color: item.color,
                        fontSize: "16px",
                      }}
                    >
                      <i className={item.icon}></i>
                    </div>

                    <div className="flex-grow-1" style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: "14px",
                          color: "var(--gyg-navy)",
                        }}
                      >
                        {item.title}
                      </div>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "12px" }}>
                        {item.count} {item.unit}
                      </small>
                    </div>

                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{ fontSize: 12, color: "var(--gyg-text-muted)" }}
                    ></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          STATISTICS SUMMARY STRIP
      ======================================================== */}
      <section className="py-4" style={{ background: "var(--gyg-bg, #f7f9fc)", borderBottom: "1px solid var(--gyg-border, #e2e5eb)" }}>
        <div className="app-container">
          <div className="row g-3">
            {stats.map((item) => (
              <div className="col-6 col-lg-3" key={item.label}>
                <div
                  className="p-3 rounded-4 d-flex align-items-center gap-3 h-100"
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--gyg-border, #e2e5eb)",
                    boxShadow: "0 2px 6px rgba(26, 43, 73, 0.04)",
                  }}
                >
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "46px",
                      height: "46px",
                      background: item.background,
                      color: item.color,
                      fontSize: "18px",
                    }}
                  >
                    <i className={item.icon}></i>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "22px",
                        fontWeight: 800,
                        color: "var(--gyg-navy)",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                      }}
                    >
                      {loading ? "..." : item.value}
                    </div>
                    <small style={{ color: "var(--gyg-text-secondary)", fontSize: "12.5px", fontWeight: 500 }}>
                      {item.label}
                    </small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          EXPLORE CATEGORIES SECTION
      ======================================================== */}
      <section id="explore" className="py-5">
        <div className="app-container">
          <div className="gyg-section-head">
            <span className="gyg-section-kicker">EXPLORE NEXORA</span>
            <h2 className="gyg-section-title">What Would You Like to Explore?</h2>
            <p className="gyg-section-desc">
              Pick a category and discover what is waiting for you.
            </p>
          </div>

          <div className="row g-4">
            {categories.map((item, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={item.title}>
                <Link
                  to={item.link}
                  className="text-decoration-none d-block h-100"
                >
                  <div
                    className="gyg-card p-4"
                    style={{
                      borderTop: `4px solid ${item.color}`,
                    }}
                  >
                    <div className="d-flex align-items-start justify-content-between mb-3">
                      <div
                        className="rounded-3 d-flex align-items-center justify-content-center"
                        style={{
                          width: "56px",
                          height: "56px",
                          background: item.background,
                          color: item.color,
                          fontSize: "22px",
                        }}
                      >
                        <i className={item.icon}></i>
                      </div>

                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 800,
                          color: item.color,
                          letterSpacing: "0.08em",
                        }}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <h4
                      style={{
                        fontSize: "21px",
                        fontWeight: 800,
                        color: "var(--gyg-navy)",
                        marginBottom: "4px",
                      }}
                    >
                      {item.title}
                    </h4>

                    <span
                      style={{
                        fontSize: "12.5px",
                        fontWeight: 600,
                        color: item.color,
                        marginBottom: "10px",
                        display: "block",
                      }}
                    >
                      {item.subtitle}
                    </span>

                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: 1.6,
                        color: "var(--gyg-text-secondary)",
                        marginBottom: "24px",
                        flexGrow: 1,
                      }}
                    >
                      {item.description}
                    </p>

                    <div className="d-flex justify-content-between align-items-center pt-3 border-top" style={{ borderColor: "var(--gyg-border-subtle)" }}>
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: item.color,
                        }}
                      >
                        Explore Now
                      </span>

                      <span
                        className="rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "34px",
                          height: "34px",
                          background: item.background,
                          color: item.color,
                          fontSize: "12px",
                        }}
                      >
                        <i className="fa-solid fa-arrow-right"></i>
                      </span>
                    </div>

                    <div className="mt-2 pt-2">
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "12px" }}>
                        <i className="fa-solid fa-database me-1"></i>
                        {loading ? "Loading..." : item.count} {item.unit}
                      </small>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          POPULAR PRODUCTS (GetYourGuide Activity Card Style)
      ======================================================== */}
      <section className="py-5" style={{ background: "var(--gyg-bg, #f7f9fc)", borderTop: "1px solid var(--gyg-border, #e2e5eb)", borderBottom: "1px solid var(--gyg-border, #e2e5eb)" }}>
        <div className="app-container">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <div>
              <span className="gyg-section-kicker">TECHNOLOGY COLLECTION</span>
              <h2 className="gyg-section-title">Popular Products</h2>
              <p className="gyg-section-desc">
                Take a look at the latest products from our API.
              </p>
            </div>

            <Link to="/Electronics" className="gyg-btn-outline" style={{ padding: "8px 18px", fontSize: "13px" }}>
              View All <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>
          </div>

          {productLoading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" style={{ width: "2.5rem", height: "2.5rem" }}></div>
              <p className="mt-3 text-muted">Loading products...</p>
            </div>
          )}

          {!productLoading && products.length === 0 && (
            <p className="text-secondary py-4">Products are currently unavailable.</p>
          )}

          <div className="row g-3 g-md-4">
            {products.map((product) => (
              <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
                <div className="gyg-activity-card">
                  <div className="gyg-card-media">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      loading="lazy"
                    />
                    <span
                      className="gyg-pill gyg-pill-neutral position-absolute top-0 start-0 m-3"
                      style={{ fontSize: "10px", padding: "3px 9px", background: "rgba(255,255,255,0.9)" }}
                    >
                      {product.category}
                    </span>
                    <button
                      type="button"
                      className="gyg-favorite-btn"
                      aria-label="Add to wishlist"
                      title="Save item"
                    >
                      <i className="fa-regular fa-heart"></i>
                    </button>
                  </div>

                  <div className="p-3 d-flex flex-column flex-grow-1">
                    <div className="gyg-rating mb-2">
                      <i className="fa-solid fa-star"></i>
                      <span>{product.rating || "New"}</span>
                      <span className="gyg-rating-count">(verified)</span>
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
                        to="/Electronics"
                        className="gyg-btn-primary"
                        style={{ padding: "6px 14px", fontSize: "12px" }}
                        aria-label={`Explore ${product.title}`}
                      >
                        Explore
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          RECIPES YOU'LL LOVE (GetYourGuide Culinary Cards)
      ======================================================== */}
      <section className="py-5">
        <div className="app-container">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <div>
              <span className="gyg-section-kicker" style={{ color: "#ea580c" }}>
                FOOD & INSPIRATION
              </span>
              <h2 className="gyg-section-title">Recipes You'll Love</h2>
              <p className="gyg-section-desc">
                Find inspiration for your next meal.
              </p>
            </div>

            <Link to="/Food" className="gyg-btn-outline" style={{ padding: "8px 18px", fontSize: "13px" }}>
              Explore Food <i className="fa-solid fa-arrow-right ms-1"></i>
            </Link>
          </div>

          {recipeLoading && (
            <div className="text-center py-5">
              <div className="spinner-border text-warning" style={{ width: "2.5rem", height: "2.5rem" }}></div>
              <p className="mt-3 text-muted">Loading recipes...</p>
            </div>
          )}

          {!recipeLoading && recipes.length === 0 && (
            <p className="text-secondary py-4">Recipes are currently unavailable.</p>
          )}

          <div className="row g-3 g-md-4">
            {recipes.map((recipe) => (
              <div className="col-12 col-sm-6 col-lg-3" key={recipe.id}>
                <div className="gyg-activity-card">
                  <div className="gyg-recipe-media">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      loading="lazy"
                    />
                    <span
                      className="gyg-pill gyg-pill-neutral position-absolute bottom-0 start-0 m-3"
                      style={{ fontSize: "10.5px", background: "rgba(255,255,255,0.92)" }}
                    >
                      <i className="fa-regular fa-clock me-1 text-warning"></i>
                      {(Number(recipe.prepTimeMinutes) || 0) +
                        (Number(recipe.cookTimeMinutes) || 0)}{" "}
                      min
                    </span>
                    <button
                      type="button"
                      className="gyg-favorite-btn"
                      aria-label="Save recipe"
                    >
                      <i className="fa-regular fa-heart"></i>
                    </button>
                  </div>

                  <div className="p-3 d-flex flex-column flex-grow-1">
                    <div className="d-flex align-items-center justify-content-between mb-1">
                      <span style={{ fontSize: "12px", color: "var(--gyg-text-muted)", fontWeight: 600 }}>
                        {recipe.cuisine || "Recipe"}
                      </span>
                      <div className="gyg-rating">
                        <i className="fa-solid fa-star"></i>
                        <span>{recipe.rating || "Popular"}</span>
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
                      title={recipe.name}
                    >
                      {recipe.name}
                    </h6>

                    <div className="mt-auto pt-2 border-top" style={{ borderColor: "var(--gyg-border-subtle)" }}>
                      <Link
                        to="/Food"
                        className="gyg-btn-outline w-100"
                        style={{ padding: "7px 14px", fontSize: "12.5px" }}
                      >
                        Explore Recipes
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          STUDENT MANAGEMENT WORKSPACE BANNER
      ======================================================== */}
      <section className="py-5" style={{ background: "var(--gyg-bg, #f7f9fc)", borderTop: "1px solid var(--gyg-border, #e2e5eb)" }}>
        <div className="app-container">
          <div
            className="rounded-4 p-4 p-md-5"
            style={{
              background: "#ffffff",
              border: "1px solid var(--gyg-border, #e2e5eb)",
              boxShadow: "0 8px 24px rgba(26, 43, 73, 0.06)",
            }}
          >
            <div className="row align-items-center g-4">
              <div className="col-12 col-lg-8">
                <span className="gyg-pill gyg-pill-teal mb-3">
                  <i className="fa-solid fa-users"></i>
                  STUDENT WORKSPACE
                </span>

                <h2
                  style={{
                    fontSize: "clamp(26px, 3.4vw, 36px)",
                    fontWeight: 800,
                    color: "var(--gyg-navy)",
                    letterSpacing: "-0.03em",
                    marginBottom: "14px",
                  }}
                >
                  Keep Your Student Records Organized.
                </h2>

                <p
                  style={{
                    color: "var(--gyg-text-secondary)",
                    lineHeight: 1.7,
                    maxWidth: "600px",
                    marginBottom: "24px",
                    fontSize: "15px",
                  }}
                >
                  Open your student management page to view, add, update and
                  delete student information through your connected API.
                </p>

                <Link to="/Crud" className="gyg-btn-primary">
                  Open Student Management
                  <i className="fa-solid fa-arrow-right"></i>
                </Link>
              </div>

              <div className="col-12 col-lg-4">
                <div
                  className="rounded-4 p-4 text-center"
                  style={{
                    background: "var(--gyg-surface-subtle, #f1f4f8)",
                    border: "1px solid var(--gyg-border, #e2e5eb)",
                  }}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: "68px",
                      height: "68px",
                      background: "#e8f8f1",
                      color: "#059669",
                      fontSize: "26px",
                    }}
                  >
                    <i className="fa-solid fa-user-graduate"></i>
                  </div>

                  <div
                    style={{
                      fontSize: "36px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {studentLoading ? "..." : students.length}
                  </div>

                  <p style={{ color: "var(--gyg-text-secondary)", fontWeight: 600, marginBottom: "12px" }}>
                    Student Records
                  </p>

                  <div className="border-top pt-2" style={{ borderColor: "var(--gyg-border)" }}>
                    <small style={{ color: "var(--gyg-text-muted)", fontSize: "12px" }}>
                      <i className="fa-solid fa-circle-check text-success me-1"></i>
                      Connected to MockAPI
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          FINAL CTA BANNER
      ======================================================== */}
      <section className="py-5">
        <div className="app-container">
          <div
            className="rounded-4 p-4 p-md-5 text-center position-relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #1a2b49 0%, #294472 100%)",
              color: "#ffffff",
              boxShadow: "0 16px 40px rgba(26, 43, 73, 0.16)",
            }}
          >
            <div
              className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-4"
              style={{
                width: "58px",
                height: "58px",
                background: "rgba(255, 255, 255, 0.1)",
                color: "var(--gyg-coral)",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                fontSize: "22px",
              }}
            >
              <i className="fa-solid fa-sparkles"></i>
            </div>

            <h2
              style={{
                color: "#ffffff",
                fontSize: "clamp(26px, 3.6vw, 38px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              Make More Happen with Nexora.
            </h2>

            <p
              style={{
                color: "#c2cddc",
                maxWidth: "580px",
                margin: "12px auto 26px",
                lineHeight: 1.7,
                fontSize: "15px",
              }}
            >
              Explore technology, discover delicious recipes and keep your
              student workspace organized — all from one place.
            </p>

            <a href="#explore" className="gyg-btn-primary">
              Start Exploring
              <i className="fa-solid fa-arrow-up"></i>
            </a>
          </div>
        </div>
      </section>

      {/* ERROR ALERT */}
      {error && (
        <div className="app-container pb-4">
          <div className="alert alert-warning mb-0 rounded-3" role="alert">
            <i className="fa-solid fa-triangle-exclamation me-2"></i>
            {error}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
