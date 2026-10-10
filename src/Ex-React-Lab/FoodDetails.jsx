
import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apiurl = "https://dummyjson.com/recipes/" + id;

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  function fetchFood() {
    setLoading(true);
    setError("");
    setFood(null);

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? "Recipe not found."
              : "Unable to load recipe. Please try again."
          );
        }

        return res.json();
      })
      .then((res) => {
        if (!res || !res.id || !res.name) {
          throw new Error("Invalid recipe data received.");
        }

        setFood(res);
      })
      .catch((err) => {
        console.log("Food Details Error =", err);
        setError(err.message || "Something went wrong. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchFood();
  }, [id]);

  function deleteFood() {
    if (!food || deleting) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${food.name}"?`
    );

    if (!confirmDelete) return;

    setDeleting(true);
    setError("");

    fetch(apiurl, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to delete recipe. Please try again.");
        }

        return res.json();
      })
      .then((res) => {
        if (res.isDeleted || res.id) {
          navigate("/Food", {
            state: {
              message:
                "Delete request completed. DummyJSON data may not be permanently deleted.",
            },
          });
        } else {
          throw new Error("The delete request could not be confirmed.");
        }
      })
      .catch((err) => {
        console.log("Delete Food Error =", err);
        setError(err.message || "Unable to delete recipe.");
      })
      .finally(() => {
        setDeleting(false);
      });
  }

  const ingredients = Array.isArray(food?.ingredients)
    ? food.ingredients
    : [];

  const instructions = Array.isArray(food?.instructions)
    ? food.instructions
    : [];

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        {/* HEADER */}
        <div className="row align-items-center g-3 mb-4">
          <div className="col-md-8">
            <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
              <i className="fa-solid fa-utensils me-2"></i>
              NEXORA / RECIPE DETAILS
            </span>

            <h1 className="display-5 fw-bold text-dark">
              Food Details.
            </h1>

            <p className="text-secondary mb-0">
              Explore ingredients, cooking instructions and recipe information.
            </p>
          </div>

          <div className="col-md-4 text-md-end">
            <Link to="/Food" className="btn btn-outline-dark rounded-pill px-4">
              <i className="fa-solid fa-arrow-left me-2"></i>
              Back to Food
            </Link>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body text-center py-5">
              <div
                className="spinner-border text-primary"
                role="status"
                aria-label="Loading recipe"
              ></div>
              <p className="text-secondary mt-3 mb-0">
                Loading recipe details...
              </p>
            </div>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="alert alert-danger rounded-4 p-4" role="alert">
            <h5 className="fw-bold">
              <i className="fa-solid fa-triangle-exclamation me-2"></i>
              Something went wrong
            </h5>

            <p className="mb-3">{error}</p>

            <button
              type="button"
              className="btn btn-danger me-2"
              onClick={fetchFood}
              disabled={deleting}
            >
              <i className="fa-solid fa-rotate-right me-2"></i>
              Try Again
            </button>

            <Link to="/Food" className="btn btn-outline-danger">
              Back to Food
            </Link>
          </div>
        )}

        {/* RECIPE DETAILS */}
        {!loading && !error && food && (
          <>
            <div className="card border-0 shadow rounded-4 overflow-hidden">
              <div className="row g-0">
                {/* IMAGE */}
                <div className="col-lg-5">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-100 h-100"
                    loading="lazy"
                    style={{
                      minHeight: "350px",
                      maxHeight: "650px",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/600x700?text=Recipe";
                    }}
                  />
                </div>

                {/* BASIC INFORMATION */}
                <div className="col-lg-7">
                  <div className="p-4 p-md-5">
                    <span className="badge bg-primary-subtle text-primary mb-3">
                      {food.cuisine || "Various Cuisine"}
                    </span>

                    <h2 className="display-6 fw-bold text-dark mb-3">
                      {food.name}
                    </h2>

                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <span className="badge text-bg-warning p-2">
                        <i className="fa-solid fa-star me-1"></i>
                        {typeof food.rating === "number"
                          ? food.rating.toFixed(1)
                          : "N/A"}
                      </span>

                      <span className="badge bg-light text-dark border p-2">
                        <i className="fa-solid fa-gauge-high me-1"></i>
                        {food.difficulty || "Not specified"}
                      </span>
                    </div>

                    <h5 className="fw-bold mb-3">Recipe Overview</h5>

                    <div className="row g-3 mb-4">
                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <i className="fa-regular fa-clock text-primary fs-5"></i>
                          <p className="small text-secondary mt-2 mb-1">
                            Prep Time
                          </p>
                          <strong>
                            {food.prepTimeMinutes ?? "N/A"} min
                          </strong>
                        </div>
                      </div>

                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <i className="fa-solid fa-fire-burner text-danger fs-5"></i>
                          <p className="small text-secondary mt-2 mb-1">
                            Cook Time
                          </p>
                          <strong>
                            {food.cookTimeMinutes ?? "N/A"} min
                          </strong>
                        </div>
                      </div>

                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <i className="fa-solid fa-users text-success fs-5"></i>
                          <p className="small text-secondary mt-2 mb-1">
                            Servings
                          </p>
                          <strong>{food.servings ?? "N/A"}</strong>
                        </div>
                      </div>

                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <i className="fa-solid fa-bolt text-warning fs-5"></i>
                          <p className="small text-secondary mt-2 mb-1">
                            Calories
                          </p>
                          <strong>
                            {food.caloriesPerServing ?? "N/A"} cal
                          </strong>
                        </div>
                      </div>

                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <i className="fa-solid fa-list text-primary fs-5"></i>
                          <p className="small text-secondary mt-2 mb-1">
                            Ingredients
                          </p>
                          <strong>{ingredients.length}</strong>
                        </div>
                      </div>

                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <i className="fa-solid fa-list-check text-success fs-5"></i>
                          <p className="small text-secondary mt-2 mb-1">
                            Steps
                          </p>
                          <strong>{instructions.length}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="alert alert-primary mb-0">
                      <i className="fa-solid fa-circle-info me-2"></i>
                      Follow the instructions below to prepare this recipe.
                    </div>
                  </div>
                </div>
              </div>

              {/* INGREDIENTS */}
              <div className="card-body p-4 p-md-5 border-top">
                <h3 className="fw-bold mb-4">
                  <i className="fa-solid fa-basket-shopping text-primary me-2"></i>
                  Ingredients
                </h3>

                {ingredients.length > 0 ? (
                  <div className="row g-3">
                    {ingredients.map((ingredient, index) => (
                      <div className="col-md-6" key={`${index}-${ingredient}`}>
                        <div className="d-flex align-items-start gap-3 border rounded-3 p-3 h-100">
                          <span className="badge bg-primary rounded-circle p-2">
                            {index + 1}
                          </span>
                          <span className="text-dark">{ingredient}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-secondary">
                    Ingredient information is not available.
                  </p>
                )}
              </div>

              {/* INSTRUCTIONS */}
              <div className="card-body p-4 p-md-5 border-top">
                <h3 className="fw-bold mb-4">
                  <i className="fa-solid fa-list-check text-primary me-2"></i>
                  Cooking Instructions
                </h3>

                {instructions.length > 0 ? (
                  <div className="d-flex flex-column gap-3">
                    {instructions.map((instruction, index) => (
                      <div
                        className="d-flex align-items-start gap-3"
                        key={`${index}-${instruction}`}
                      >
                        <span
                          className="badge bg-dark rounded-circle p-3"
                          style={{ minWidth: "40px" }}
                        >
                          {index + 1}
                        </span>

                        <div className="bg-light rounded-3 p-3 flex-grow-1">
                          <p className="mb-0 text-secondary">
                            {instruction}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-secondary">
                    Cooking instructions are not available.
                  </p>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="card-footer bg-white border-top p-4 p-md-5">
                <div className="d-flex flex-wrap gap-2">
                  <Link to="/Food" className="btn btn-primary rounded-pill px-4">
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    Back to Recipes
                  </Link>

                  <button
                    type="button"
                    className="btn btn-outline-danger rounded-pill px-4"
                    onClick={deleteFood}
                    disabled={deleting}
                  >
                    {deleting ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          aria-hidden="true"
                        ></span>
                        Deleting...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-trash-can me-2"></i>
                        Delete Recipe
                      </>
                    )}
                  </button>
                </div>

                <p className="text-secondary small mt-3 mb-0">
                  Note: DummyJSON is a demo API. Delete requests are simulated;
                  changes may not persist permanently.
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default FoodDetails;
