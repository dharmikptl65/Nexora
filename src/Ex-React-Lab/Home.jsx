import React, { useEffect, useState } from "react";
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

  const gradient = "linear-gradient(135deg, #4F46E5, #818CF8)";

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
      color: "#4F46E5",
      background: "#EEF2FF",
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
      color: "#EA580C",
      background: "#FFF4E8",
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
      background: "#E8F8F1",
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
      color: "#4F46E5",
      background: "#EEF2FF",
    },
    {
      label: "Food Recipes",
      value: recipeCount,
      icon: "fa-solid fa-bowl-food",
      color: "#EA580C",
      background: "#FFF4E8",
    },
    {
      label: "Student Records",
      value: students.length,
      icon: "fa-solid fa-users",
      color: "#059669",
      background: "#E8F8F1",
    },
    {
      label: "Main Categories",
      value: "03",
      icon: "fa-solid fa-layer-group",
      color: "#0284C7",
      background: "#E8F5FF",
    },
  ];

  const loading = productLoading || recipeLoading || studentLoading;

  return (
    <div
      style={{
        background: "#FFFFFF",
        color: "#202943",
        fontFamily: "Inter, Arial, sans-serif",
        minHeight: "100vh",
      }}
    >
      {/* HERO */}

      <section
        className="py-5"
        style={{
          background:
            "radial-gradient(circle at 85% 20%, #E8E9FF 0, transparent 30%), linear-gradient(135deg, #F8FAFF, #FFFFFF 70%)",
        }}
      >
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-7">
              <div
                className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4"
                style={{
                  background: "#EEF2FF",
                  color: "#4F46E5",
                  fontSize: "12px",
                  fontWeight: "700",
                  letterSpacing: "1.5px",
                }}
              >
                <i className="fa-solid fa-sparkles"></i>
                WELCOME TO NEXORA
              </div>

              <h1
                className="fw-bold mb-4"
                style={{
                  fontSize: "clamp(42px, 6vw, 72px)",
                  lineHeight: "1.12",
                  letterSpacing: "-2px",
                  color: "#18213D",
                }}
              >
                A Smarter Way
                <br />
                to Explore{" "}
                <span
                  style={{
                    background: gradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Everything.
                </span>
              </h1>

              <p
                className="text-secondary mb-4"
                style={{
                  fontSize: "17px",
                  lineHeight: "1.9",
                  maxWidth: "570px",
                }}
              >
                One simple platform for discovering technology, finding recipes
                and organizing student information. Everything you need, all in
                one place.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a
                  href="#explore"
                  className="btn text-white rounded-3 px-4 py-3 fw-semibold"
                  style={{
                    background: gradient,
                    border: "none",
                    boxShadow: "0 8px 20px rgba(79,70,229,0.2)",
                  }}
                >
                  Explore Now
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </a>

                <Link
                  to="/Signup"
                  className="btn rounded-3 px-4 py-3 fw-semibold"
                  style={{
                    background: "#FFFFFF",
                    color: "#6C757D",
                    border: "1px solid #6C757D",
                  }}
                >
                  <i className="fa-regular fa-user me-2"></i>
                  Get Started
                </Link>
              </div>

              <div className="d-flex flex-wrap gap-4 mt-5">
                <div>
                  <div className="fw-bold fs-4">
                    {loading ? "..." : productCount}
                    <span style={{ color: "#4F46E5" }}>+</span>
                  </div>
                  <small className="text-secondary">Products</small>
                </div>

                <div
                  style={{
                    width: "1px",
                    background: "#E5E7EB",
                  }}
                ></div>

                <div>
                  <div className="fw-bold fs-4">
                    {loading ? "..." : recipeCount}
                    <span style={{ color: "#4F46E5" }}>+</span>
                  </div>
                  <small className="text-secondary">Recipes</small>
                </div>

                <div
                  style={{
                    width: "1px",
                    background: "#E5E7EB",
                  }}
                ></div>

                <div>
                  <div className="fw-bold fs-4">
                    {loading ? "..." : students.length}
                  </div>
                  <small className="text-secondary">Students</small>
                </div>
              </div>
            </div>

            {/* LIGHT DASHBOARD PREVIEW */}

            <div className="col-12 col-lg-5">
              <div
                className="rounded-5 p-3 p-md-4"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E9ECF5",
                  boxShadow: "0 25px 70px rgba(54,65,110,0.12)",
                }}
              >
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <div>
                    <small className="fw-semibold" style={{ color: "#8189A3" }}>
                      YOUR WORKSPACE
                    </small>
                    <h4 className="fw-bold mt-2 mb-0">Quick Overview</h4>
                  </div>

                  <div
                    className="rounded-4 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "#EEF2FF",
                      color: "#4F46E5",
                    }}
                  >
                    <i className="fa-solid fa-chart-simple fs-4"></i>
                  </div>
                </div>

                <div
                  className="rounded-4 p-4 mb-3"
                  style={{
                    background: "linear-gradient(135deg, #EEF2FF, #F7F5FF)",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <small className="text-secondary">
                        YOUR NEXORA ACTIVITY
                      </small>
                      <h3 className="fw-bold mt-2 mb-1">
                        {loading ? "Loading..." : "All in one place"}
                      </h3>
                      <p className="text-secondary small mb-0">
                        Your main sections at a glance.
                      </p>
                    </div>

                    <div
                      className="d-none d-sm-flex rounded-circle align-items-center justify-content-center"
                      style={{
                        width: "65px",
                        height: "65px",
                        background: "#FFFFFF",
                        color: "#4F46E5",
                      }}
                    >
                      <i className="fa-solid fa-wand-magic-sparkles fs-3"></i>
                    </div>
                  </div>
                </div>

                {categories.map((item) => (
                  <Link
                    to={item.link}
                    key={item.title}
                    className="d-flex align-items-center gap-3 p-3 mb-2 rounded-4 text-decoration-none"
                    style={{
                      color: "#202943",
                      background: "#FFFFFF",
                      border: "1px solid #EEF0F6",
                    }}
                  >
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "45px",
                        height: "45px",
                        background: item.background,
                        color: item.color,
                      }}
                    >
                      <i className={item.icon}></i>
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-bold">{item.title}</div>
                      <small className="text-secondary">
                        {item.count} {item.unit}
                      </small>
                    </div>

                    <i className="fa-solid fa-arrow-up-right-from-square text-secondary small"></i>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}

      <section className="py-4">
        <div className="container">
          <div className="row g-3">
            {stats.map((item) => (
              <div className="col-6 col-lg-3" key={item.label}>
                <div
                  className="d-flex align-items-center gap-3 p-3 p-md-4 rounded-4 h-100"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #E9ECF5",
                    boxShadow: "0 5px 20px rgba(30,41,80,0.035)",
                  }}
                >
                  <div
                    className="rounded-4 d-flex align-items-center justify-content-center flex-shrink-0"
                    style={{
                      width: "48px",
                      height: "48px",
                      background: item.background,
                      color: item.color,
                    }}
                  >
                    <i className={`${item.icon} fs-5`}></i>
                  </div>

                  <div>
                    <h4 className="fw-bold mb-1">
                      {loading ? "..." : item.value}
                    </h4>
                    <small className="text-secondary">{item.label}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE CATEGORIES */}

      <section id="explore" className="py-5">
        <div className="container">
          <div className="row align-items-end mb-4 g-3">
            <div className="col-12 col-md-8">
              <span
                className="fw-bold small"
                style={{ color: "#4F46E5", letterSpacing: "1.8px" }}
              >
                EXPLORE NEXORA
              </span>

              <h2
                className="fw-bold mt-3 mb-2"
                style={{
                  color: "#18213D",
                  fontSize: "clamp(28px, 4vw, 40px)",
                }}
              >
                What Would You Like to Explore?
              </h2>

              <p className="text-secondary mb-0">
                Pick a category and discover what is waiting for you.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {categories.map((item, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={item.title}>
                <Link
                  to={item.link}
                  className="text-decoration-none d-block h-100"
                  style={{ color: "inherit" }}
                >
                  <div
                    className="rounded-5 p-4 h-100"
                    style={{
                      background: item.background,
                      border: "1px solid #FFFFFF",
                      transition: "transform .2s, box-shadow .2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-5px)";
                      e.currentTarget.style.boxShadow =
                        "0 15px 35px rgba(30,41,80,0.09)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div className="d-flex align-items-start justify-content-between mb-4">
                      <div
                        className="rounded-4 d-flex align-items-center justify-content-center"
                        style={{
                          width: "62px",
                          height: "62px",
                          background: "#FFFFFF",
                          color: item.color,
                          boxShadow: "0 5px 15px rgba(30,41,80,0.05)",
                        }}
                      >
                        <i className={`${item.icon} fs-3`}></i>
                      </div>

                      <span
                        className="fw-bold"
                        style={{ color: item.color, opacity: 0.7 }}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <h4 className="fw-bold mb-2">{item.title}</h4>

                    <p className="text-secondary small fw-semibold mb-3">
                      {item.subtitle}
                    </p>

                    <p
                      className="text-secondary mb-4"
                      style={{ lineHeight: 1.8 }}
                    >
                      {item.description}
                    </p>

                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-bold" style={{ color: item.color }}>
                        Explore Now
                      </span>

                      <span
                        className="rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "38px",
                          height: "38px",
                          background: "#FFFFFF",
                          color: item.color,
                        }}
                      >
                        <i className="fa-solid fa-arrow-right"></i>
                      </span>
                    </div>

                    <div
                      className="border-top mt-4 pt-3"
                      style={{ borderColor: "rgba(100,116,139,0.16)" }}
                    >
                      <small className="text-secondary">
                        <i className="fa-solid fa-database me-2"></i>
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

      {/* PRODUCTS */}

      <section className="py-5" style={{ background: "#F8F9FD" }}>
        <div className="container">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <div>
              <span
                className="fw-bold small"
                style={{ color: "#4F46E5", letterSpacing: "1.8px" }}
              >
                TECHNOLOGY COLLECTION
              </span>

              <h2 className="fw-bold mt-3 mb-2">Popular Products</h2>

              <p className="text-secondary mb-0">
                Take a look at the latest products from our API.
              </p>
            </div>

            <Link
              to="/Electronics"
              className="btn btn-outline-primary rounded-3 px-4 py-2"
            >
              View All <i className="fa-solid fa-arrow-right ms-2"></i>
            </Link>
          </div>

          {productLoading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary"></div>
              <p className="text-secondary mt-3">Loading products...</p>
            </div>
          )}

          {!productLoading && products.length === 0 && (
            <p className="text-secondary py-4">
              Products are currently unavailable.
            </p>
          )}

          <div className="row g-4">
            {products.map((product) => (
              <div className="col-6 col-md-6 col-lg-3" key={product.id}>
                <div
                  className="h-100 rounded-4 overflow-hidden"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #ECEEF5",
                    boxShadow: "0 4px 18px rgba(30,41,80,0.035)",
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center position-relative"
                    style={{
                      height: "210px",
                      background: "#FFFFFF",
                    }}
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      loading="lazy"
                      className="img-fluid"
                      style={{
                        maxHeight: "175px",
                        maxWidth: "90%",
                        objectFit: "contain",
                      }}
                    />

                    <span
                      className="badge position-absolute top-0 start-0 m-3 rounded-pill"
                      style={{
                        background: "#EEF2FF",
                        color: "#4F46E5",
                      }}
                    >
                      {product.category}
                    </span>
                  </div>

                  <div className="p-3 p-md-4">
                    <h6 className="fw-bold mb-2">{product.title}</h6>

                    <div className="small text-secondary mb-3">
                      <i className="fa-solid fa-star text-warning me-1"></i>
                      {product.rating || "New"} rating
                    </div>

                    <div className="d-flex justify-content-between align-items-center gap-2">
                      <div>
                        <small className="text-secondary d-block">Price</small>
                        <span className="fw-bold fs-5">
                          ${Number(product.price).toFixed(2)}
                        </span>
                      </div>

                      <Link
                        to="/Electronics"
                        className="btn btn-light rounded-3 border"
                        aria-label={`Explore ${product.title}`}
                      >
                        <i className="fa-solid fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECIPES */}

      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
            <div>
              <span
                className="fw-bold small"
                style={{ color: "#EA580C", letterSpacing: "1.8px" }}
              >
                FOOD & INSPIRATION
              </span>

              <h2 className="fw-bold mt-3 mb-2">Recipes You'll Love</h2>

              <p className="text-secondary mb-0">
                Find inspiration for your next meal.
              </p>
            </div>

            <Link
              to="/Food"
              className="btn btn-outline-dark rounded-3 px-4 py-2"
            >
              Explore Food <i className="fa-solid fa-arrow-right ms-2"></i>
            </Link>
          </div>

          {recipeLoading && (
            <div className="text-center py-5">
              <div className="spinner-border text-warning"></div>
              <p className="text-secondary mt-3">Loading recipes...</p>
            </div>
          )}

          {!recipeLoading && recipes.length === 0 && (
            <p className="text-secondary py-4">
              Recipes are currently unavailable.
            </p>
          )}

          <div className="row g-4">
            {recipes.map((recipe) => (
              <div className="col-6 col-md-6 col-lg-3" key={recipe.id}>
                <div
                  className="h-100 rounded-4 overflow-hidden"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #ECEEF5",
                    boxShadow: "0 4px 18px rgba(30,41,80,0.035)",
                  }}
                >
                  <div className="position-relative">
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      loading="lazy"
                      className="w-100"
                      style={{
                        height: "195px",
                        objectFit: "cover",
                      }}
                    />

                    <span className="badge bg-white text-dark position-absolute bottom-0 start-0 m-3 rounded-pill">
                      <i className="fa-regular fa-clock text-warning me-1"></i>
                      {(Number(recipe.prepTimeMinutes) || 0) +
                        (Number(recipe.cookTimeMinutes) || 0)}{" "}
                      min
                    </span>
                  </div>

                  <div className="p-3 p-md-4">
                    <h6 className="fw-bold mb-2">{recipe.name}</h6>

                    <p className="small text-secondary mb-3">
                      {recipe.cuisine || "Recipe Collection"}
                    </p>

                    <div className="small text-secondary mb-3">
                      <i className="fa-solid fa-star text-warning me-1"></i>
                      {recipe.rating || "Popular"}
                      {recipe.rating ? " rating" : ""}
                    </div>

                    <Link
                      to="/Food"
                      className="btn btn-outline-secondary rounded-3 w-100"
                    >
                      Explore Recipes
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STUDENT MANAGEMENT */}

      <section className="py-5" style={{ background: "#F8F9FD" }}>
        <div className="container">
          <div
            className="rounded-5 p-4 p-md-5"
            style={{
              background: "linear-gradient(135deg, #EEF2FF, #F4F0FF)",
              border: "1px solid #E6E8FF",
            }}
          >
            <div className="row align-items-center g-4">
              <div className="col-12 col-lg-8">
                <div
                  className="d-inline-block rounded-pill px-3 py-2 mb-3"
                  style={{
                    background: "#FFFFFF",
                    color: "#4F46E5",
                    fontSize: "12px",
                    fontWeight: "700",
                  }}
                >
                  <i className="fa-solid fa-users me-2"></i>
                  STUDENT WORKSPACE
                </div>

                <h2 className="fw-bold mb-3" style={{ color: "#202943" }}>
                  Keep Your Student Records Organized.
                </h2>

                <p
                  className="text-secondary mb-4"
                  style={{ lineHeight: 1.8, maxWidth: "600px" }}
                >
                  Open your student management page to view, add, update and
                  delete student information through your connected API.
                </p>

                <Link
                  to="/Crud"
                  className="btn text-white rounded-3 px-4 py-3 fw-semibold"
                  style={{ background: gradient }}
                >
                  Open Student Management
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>
              </div>

              <div className="col-12 col-lg-4">
                <div
                  className="rounded-4 bg-white p-4 text-center"
                  style={{
                    boxShadow: "0 10px 30px rgba(54,65,110,0.08)",
                  }}
                >
                  <div
                    className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{
                      width: "72px",
                      height: "72px",
                      background: "#E8F8F1",
                      color: "#059669",
                    }}
                  >
                    <i className="fa-solid fa-user-graduate fs-2"></i>
                  </div>

                  <h2 className="fw-bold mb-1">
                    {studentLoading ? "..." : students.length}
                  </h2>

                  <p className="text-secondary mb-0">Student Records</p>

                  <hr />

                  <small className="text-secondary">
                    <i className="fa-solid fa-database me-2"></i>
                    Connected to MockAPI
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="py-5">
        <div className="container">
          <div
            className="rounded-5 p-4 p-md-5 text-center"
            style={{
              background: "linear-gradient(135deg, #EEF2FF, #F6F3FF)",
              border: "1px solid #E7E9FF",
            }}
          >
            <div
              className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-4"
              style={{
                width: "62px",
                height: "62px",
                background: "#FFFFFF",
                color: "#4F46E5",
                boxShadow: "0 5px 20px rgba(79,70,229,0.1)",
              }}
            >
              <i className="fa-solid fa-sparkles fs-3"></i>
            </div>

            <h2 className="fw-bold" style={{ color: "#202943" }}>
              Make More Happen with Nexora.
            </h2>

            <p
              className="text-secondary mt-3 mb-4 mx-auto"
              style={{ maxWidth: "600px", lineHeight: 1.8 }}
            >
              Explore technology, discover delicious recipes and keep your
              student workspace organized — all from one place.
            </p>

            <a
              href="#explore"
              className="btn text-white rounded-3 px-4 py-3 fw-semibold"
              style={{ background: gradient }}
            >
              Start Exploring
              <i className="fa-solid fa-arrow-up ms-2"></i>
            </a>
          </div>
        </div>
      </section>

      {error && (
        <div className="container pb-3">
          <div className="alert alert-warning mb-0" role="alert">
            {error}
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
