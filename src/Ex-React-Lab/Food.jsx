import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Food() {
  const apiurl = "https://dummyjson.com/recipes";

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(apiurl)
      .then((res) => res.json())
      .then((res) => {
        console.log("Food =", res);
        setData(res.recipes);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Food Error =", error);
        setLoading(false);
      });
  }, []);

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="bg-white py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center g-4 g-lg-5">
            {/* LEFT CONTENT */}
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
                Explore delicious recipes from different cuisines, discover new
                flavors and find your next favorite meal.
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
                    {loading ? "Loading..." : `${data.length}+ Recipes`}
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT CONTENT */}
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

      {/* ================= CATEGORY STRIP ================= */}
      <section className="bg-light border-top border-bottom py-3">
        <div className="container">
          <div className="row g-2">
            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                <div className="bg-primary-subtle text-primary rounded-3 p-3">
                  <i className="fa-solid fa-earth-americas"></i>
                </div>

                <div>
                  <div className="fw-bold">Global</div>
                  <small className="text-secondary">Cuisines</small>
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                <div className="bg-primary-subtle text-primary rounded-3 p-3">
                  <i className="fa-solid fa-fire"></i>
                </div>

                <div>
                  <div className="fw-bold">Popular</div>
                  <small className="text-secondary">Recipes</small>
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                <div className="bg-success-subtle text-success rounded-3 p-3">
                  <i className="fa-solid fa-leaf"></i>
                </div>

                <div>
                  <div className="fw-bold">Fresh</div>
                  <small className="text-secondary">Ingredients</small>
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-3 p-3 h-100 d-flex align-items-center gap-3">
                <div className="bg-warning-subtle text-warning rounded-3 p-3">
                  <i className="fa-solid fa-clock"></i>
                </div>

                <div>
                  <div className="fw-bold">Easy</div>
                  <small className="text-secondary">To Prepare</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOD COLLECTION ================= */}
      <section id="food-collection" className="bg-white py-5">
        <div className="container py-lg-4">
          {/* SECTION HEADER */}
          <div className="row align-items-end mb-4">
            <div className="col-12 col-lg-8">
              <span className="text-primary small fw-bold">
                EXPLORE THE COLLECTION
              </span>

              <h2 className="display-6 fw-bold text-dark mt-2 mb-2">
                Recipes worth
                <span className="text-primary ms-2">discovering.</span>
              </h2>

              <p className="text-secondary mb-0">
                Browse recipes by cuisine, difficulty, rating and calories.
              </p>
            </div>

            <div className="col-12 col-lg-4 mt-3 mt-lg-0 text-lg-end">
              <span className="badge bg-light text-secondary border rounded-pill px-3 py-2">
                <i className="fa-solid fa-layer-group text-primary me-2"></i>

                {loading
                  ? "Loading recipes..."
                  : `${data.length} recipes found`}
              </span>
            </div>
          </div>

          {/* ================= LOADING ================= */}
          {loading && (
            <div className="d-flex flex-column justify-content-center align-items-center py-5">
              <div
                className="spinner-border text-primary"
                role="status"
                style={{ width: "3rem", height: "3rem" }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>

              <p className="text-secondary mt-3 mb-0">Loading recipes...</p>
            </div>
          )}

          {/* ================= FOOD CARDS ================= */}
          {!loading && (
            <div className="row g-3 g-md-4">
              {data.map((food) => (
                <div className="col-6 col-md-4 col-lg-3" key={food.id}>
                  <div className="card border shadow-sm h-100 overflow-hidden">
                    {/* IMAGE */}
                    <div className="bg-light">
                      <img
                        src={food.image}
                        className="card-img-top img-fluid"
                        alt={food.name}
                      />
                    </div>

                    {/* CARD BODY */}
                    <div className="card-body d-flex flex-column">
                      {/* CUISINE */}
                      <div className="mb-2">
                        <span className="badge bg-light text-dark border">
                          <i className="fa-solid fa-globe text-primary me-1"></i>
                          {food.cuisine}
                        </span>
                      </div>

                      {/* FOOD NAME */}
                      <h5 className="card-title fw-bold">{food.name}</h5>

                      {/* DIFFICULTY */}
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <span className="bg-primary-subtle text-primary rounded-circle p-2">
                          <i className="fa-solid fa-chart-simple"></i>
                        </span>

                        <small className="text-secondary">Difficulty:</small>

                        <strong className="small">{food.difficulty}</strong>
                      </div>

                      {/* CALORIES */}
                      <div className="border-top pt-3 mb-3 d-flex justify-content-between align-items-center">
                        <span className="small text-secondary">
                          <i className="fa-solid fa-fire-flame-curved text-warning me-1"></i>
                          Calories
                        </span>

                        <strong className="small">
                          {food.caloriesPerServing} cal
                        </strong>
                      </div>

                      {/* RATING */}
                      <div className="mb-3">
                        <span className="badge text-bg-warning">
                          <i className="fa-solid fa-star me-1"></i>
                          {food.rating}
                        </span>
                      </div>

                      {/* DETAILS */}
                      <Link
                        to={"/FoodDetails/" + food.id}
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

          {/* ================= NO DATA ================= */}
          {!loading && data.length === 0 && (
            <div className="text-center py-5">
              <i className="fa-solid fa-utensils fs-1 text-secondary mb-3"></i>

              <h4 className="fw-bold">No recipes found</h4>

              <p className="text-secondary mb-0">Please try again later.</p>
            </div>
          )}
        </div>
      </section>

      {/* ================= INFORMATION SECTION ================= */}
      <section className="bg-dark text-white py-5">
        <div className="container py-lg-4">
          <div className="row align-items-center g-4 g-lg-5">
            {/* LEFT */}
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

            {/* RIGHT */}
            <div className="col-12 col-lg-6">
              <div className="row g-3">
                <div className="col-6">
                  <div className="bg-secondary bg-opacity-10 border border-secondary rounded-4 p-4 h-100">
                    <i className="fa-solid fa-utensils text-info fs-4 mb-3"></i>

                    <h5 className="fw-bold">Recipes</h5>

                    <p className="text-secondary small mb-0">
                      Explore different meals
                    </p>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-secondary bg-opacity-10 border border-secondary rounded-4 p-4 h-100">
                    <i className="fa-solid fa-star text-warning fs-4 mb-3"></i>

                    <h5 className="fw-bold">Ratings</h5>

                    <p className="text-secondary small mb-0">
                      Discover highly rated food
                    </p>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-secondary bg-opacity-10 border border-secondary rounded-4 p-4 h-100">
                    <i className="fa-solid fa-fire text-warning fs-4 mb-3"></i>

                    <h5 className="fw-bold">Calories</h5>

                    <p className="text-secondary small mb-0">
                      Check nutritional values
                    </p>
                  </div>
                </div>

                <div className="col-6">
                  <div className="bg-secondary bg-opacity-10 border border-secondary rounded-4 p-4 h-100">
                    <i className="fa-solid fa-earth-americas text-success fs-4 mb-3"></i>

                    <h5 className="fw-bold">Cuisine</h5>

                    <p className="text-secondary small mb-0">Taste the world</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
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
