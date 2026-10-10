
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Food() {
  const apiurl = "https://dummyjson.com/recipes";

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  function fetchFood() {
    setLoading(true);
    setError("");

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load recipes. Please try again.");
        }

        return res.json();
      })
      .then((res) => {
        if (!Array.isArray(res.recipes)) {
          throw new Error("Invalid recipe data received.");
        }

        setData(res.recipes);
      })
      .catch((error) => {
        console.log("Food Error =", error);
        setError(error.message || "Something went wrong. Please try again.");
        setData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchFood();
  }, []);

  const filteredFood = data.filter((food) => {
    const name = food.name || "";
    const cuisine = food.cuisine || "";

    return (
      name.toLowerCase().includes(search.toLowerCase()) ||
      cuisine.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <>
      {/* HERO SECTION */}
      <section className="bg-white py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-7">
              <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-4">
                <i className="fa-solid fa-utensils me-2"></i>
                NEXORA / FOOD COLLECTION
              </span>

              <h1 className="display-2 fw-bold text-dark lh-1 mb-3">
                Discover
                <br />
                <span className="text-primary">Great Food.</span>
              </h1>

              <p className="lead text-secondary mb-4">
                Explore delicious recipes from different cuisines, discover
                new flavors and find your next favorite meal.
              </p>

              <div className="d-flex flex-wrap gap-2">
                <a
                  href="#food-collection"
                  className="btn btn-primary rounded-pill px-4 py-3"
                >
                  Explore Recipes
                  <i className="fa-solid fa-arrow-down ms-2"></i>
                </a>

                <div className="bg-light border rounded-pill px-4 py-3">
                  <i className="fa-solid fa-bowl-food text-primary me-2"></i>
                  <span className="fw-semibold">
                    {loading ? "Loading..." : `${data.length} Recipes`}
                  </span>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="bg-dark text-white rounded-4 p-4 p-md-5 shadow h-100">
                <span className="small text-info fw-bold">
                  THE NEXORA TABLE
                </span>

                <h3 className="display-6 fw-bold mt-3 mb-3">
                  Find.
                  <br />
                  Cook.
                  <br />
                  Enjoy.
                </h3>

                <p className="text-secondary mb-4">
                  A curated collection of recipes designed to make food
                  discovery simple and enjoyable.
                </p>

                <div className="d-flex flex-wrap gap-2">
                  <span className="badge bg-secondary-subtle text-light px-3 py-2">
                    <i className="fa-solid fa-star me-2"></i>
                    Rated Recipes
                  </span>

                  <span className="badge bg-secondary-subtle text-light px-3 py-2">
                    <i className="fa-solid fa-globe me-2"></i>
                    Global Cuisine
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section className="bg-light border-top border-bottom py-3">
        <div className="container">
          <div className="row g-2">
            {[
              {
                icon: "fa-earth-americas",
                title: "Global",
                subtitle: "Cuisines",
                color: "primary",
              },
              {
                icon: "fa-fire",
                title: "Popular",
                subtitle: "Recipes",
                color: "primary",
              },
              {
                icon: "fa-leaf",
                title: "Fresh",
                subtitle: "Ingredients",
                color: "success",
              },
              {
                icon: "fa-clock",
                title: "Easy",
                subtitle: "To Prepare",
                color: "warning",
              },
            ].map((item) => (
              <div className="col-6 col-md-3" key={item.title}>
                <div className="bg-white border rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                  <div
                    className={`bg-${item.color}-subtle text-${item.color} rounded-3 p-3`}
                  >
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>

                  <div>
                    <div className="fw-bold">{item.title}</div>
                    <small className="text-secondary">{item.subtitle}</small>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOD COLLECTION */}
      <section id="food-collection" className="bg-white py-5">
        <div className="container py-lg-4">
          <div className="row align-items-end mb-4">
            <div className="col-12 col-lg-7">
              <span className="text-primary small fw-bold">
                EXPLORE THE COLLECTION
              </span>

              <h2 className="display-6 fw-bold text-dark mt-2 mb-2">
                Recipes worth{" "}
                <span className="text-primary">discovering.</span>
              </h2>

              <p className="text-secondary mb-0">
                Browse recipes by cuisine, difficulty, rating and calories.
              </p>
            </div>

            <div className="col-12 col-lg-5 mt-3">
              <label htmlFor="foodSearch" className="form-label fw-semibold">
                Search recipes
              </label>

              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="fa-solid fa-magnifying-glass"></i>
                </span>

                <input
                  id="foodSearch"
                  type="search"
                  className="form-control"
                  placeholder="Recipe name or cuisine..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setSearch("")}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <span className="badge bg-light text-secondary border rounded-pill px-3 py-2">
              <i className="fa-solid fa-layer-group text-primary me-2"></i>
              {loading
                ? "Loading recipes..."
                : `${filteredFood.length} recipes found`}
            </span>
          </div>

          {/* LOADING */}
          {loading && (
            <div
              className="d-flex flex-column justify-content-center align-items-center py-5"
              role="status"
              aria-live="polite"
            >
              <div
                className="spinner-border text-primary"
                style={{ width: "3rem", height: "3rem" }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>

              <p className="text-secondary mt-3 mb-0">Loading recipes...</p>
            </div>
          )}

          {/* ERROR */}
          {!loading && error && (
            <div className="alert alert-danger text-center py-4" role="alert">
              <i className="fa-solid fa-triangle-exclamation fs-2 mb-3"></i>

              <h5 className="fw-bold">Unable to load recipes</h5>

              <p className="mb-3">{error}</p>

              <button
                type="button"
                className="btn btn-danger"
                onClick={fetchFood}
              >
                <i className="fa-solid fa-rotate-right me-2"></i>
                Try Again
              </button>
            </div>
          )}

          {/* RECIPE CARDS */}
          {!loading && !error && filteredFood.length > 0 && (
            <div className="row g-3 g-md-4">
              {filteredFood.map((food) => (
                <div className="col-6 col-md-4 col-lg-3" key={food.id}>
                  <div className="card border shadow-sm h-100 overflow-hidden">
                    <div className="bg-light">
                      <img
                        src={food.image}
                        className="card-img-top img-fluid"
                        alt={food.name || "Recipe"}
                        loading="lazy"
                        style={{
                          height: "200px",
                          objectFit: "cover",
                        }}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://placehold.co/400x300?text=Recipe+Image";
                        }}
                      />
                    </div>

                    <div className="card-body d-flex flex-column">
                      <div className="mb-2">
                        <span className="badge bg-light text-dark border">
                          <i className="fa-solid fa-globe text-primary me-1"></i>
                          {food.cuisine || "Various"}
                        </span>
                      </div>

                      <h5 className="card-title fw-bold">
                        {food.name || "Untitled Recipe"}
                      </h5>

                      <div className="d-flex align-items-center gap-2 mb-3">
                        <span className="bg-primary-subtle text-primary rounded-circle p-2">
                          <i className="fa-solid fa-chart-simple"></i>
                        </span>

                        <small className="text-secondary">Difficulty:</small>

                        <strong className="small">
                          {food.difficulty || "Not specified"}
                        </strong>
                      </div>

                      <div className="border-top pt-3 mb-3 d-flex justify-content-between align-items-center">
                        <span className="small text-secondary">
                          <i className="fa-solid fa-fire-flame-curved text-warning me-1"></i>
                          Calories
                        </span>

                        <strong className="small">
                          {food.caloriesPerServing ?? "N/A"} cal
                        </strong>
                      </div>

                      <div className="mb-3">
                        <span className="badge text-bg-warning">
                          <i className="fa-solid fa-star me-1"></i>
                          {typeof food.rating === "number"
                            ? food.rating.toFixed(1)
                            : "N/A"}
                        </span>
                      </div>

                      <Link
                        to={`/FoodDetails/${food.id}`}
                        className="btn btn-dark w-100 mt-auto"
                      >
                        View Recipe
                        <i className="fa-solid fa-arrow-right ms-2"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* NO MATCHING RECIPES */}
          {!loading && !error && filteredFood.length === 0 && (
            <div className="text-center py-5">
              <i className="fa-solid fa-utensils fs-1 text-secondary mb-3"></i>

              <h4 className="fw-bold">
                {data.length === 0 ? "No recipes found" : "No matching recipes"}
              </h4>

              <p className="text-secondary">
                {data.length === 0
                  ? "There are no recipes to display right now."
                  : "Try a different recipe name or cuisine."}
              </p>

              {search && (
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={() => setSearch("")}
                >
                  Clear Search
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* INFORMATION SECTION */}
      <section className="bg-dark text-white py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <span className="text-info small fw-bold">
                MORE THAN A FOOD LIST
              </span>

              <h2 className="display-5 fw-bold mt-3 mb-3">
                Every recipe has
                <br />
                <span className="text-info">a story.</span>
              </h2>

              <p className="text-secondary">
                From everyday meals to international favorites, Nexora brings
                recipes together in one clean and simple experience.
              </p>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <span className="badge bg-secondary-subtle text-light px-3 py-2">
                  <i className="fa-solid fa-check text-info me-2"></i>
                  Easy Discovery
                </span>

                <span className="badge bg-secondary-subtle text-light px-3 py-2">
                  <i className="fa-solid fa-check text-info me-2"></i>
                  Recipe Details
                </span>

                <span className="badge bg-secondary-subtle text-light px-3 py-2">
                  <i className="fa-solid fa-check text-info me-2"></i>
                  Global Flavors
                </span>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="row g-3">
                {[
                  {
                    icon: "fa-utensils",
                    title: "Recipes",
                    description: "Explore different meals",
                    color: "info",
                  },
                  {
                    icon: "fa-star",
                    title: "Ratings",
                    description: "Discover highly rated food",
                    color: "warning",
                  },
                  {
                    icon: "fa-fire",
                    title: "Calories",
                    description: "Check nutritional values",
                    color: "warning",
                  },
                  {
                    icon: "fa-earth-americas",
                    title: "Cuisine",
                    description: "Taste the world",
                    color: "success",
                  },
                ].map((item) => (
                  <div className="col-6" key={item.title}>
                    <div className="bg-secondary bg-opacity-10 border border-secondary rounded-4 p-4 h-100">
                      <i
                        className={`fa-solid ${item.icon} text-${item.color} fs-4 mb-3`}
                      ></i>

                      <h5 className="fw-bold">{item.title}</h5>

                      <p className="text-secondary small mb-0">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 text-center">
            <div className="mb-3">
              <span className="bg-primary-subtle text-primary rounded-circle p-3 d-inline-block">
                <i className="fa-solid fa-kitchen-set fs-4"></i>
              </span>
            </div>

            <h2 className="display-6 fw-bold text-dark mb-2">
              Your next favorite recipe is waiting.
            </h2>

            <p className="text-secondary mx-auto mb-4">
              Explore the collection and find something delicious to make today.
            </p>

            <a
              href="#food-collection"
              className="btn btn-primary rounded-pill px-4 py-3"
            >
              Browse Food Collection
              <i className="fa-solid fa-arrow-up ms-2"></i>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Food;
