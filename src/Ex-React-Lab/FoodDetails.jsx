import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apiurl = "https://dummyjson.com/recipes/" + id;

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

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
  }, [apiurl]);

  function deleteFood() {
    if (!food || deleting) return;

    setError("");
    setShowDeleteModal(true);
  }

  function confirmDeleteFood() {
    if (!food || deleting) return;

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
          setShowDeleteModal(false);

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
        setShowDeleteModal(false);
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
    <>
      <div
        style={{
          background: "var(--gyg-bg, #f7f9fc)",
          minHeight: "100vh",
          padding: "40px 0 70px",
        }}
      >
        <div className="app-container">
          {/* Breadcrumb Navigation */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div
              className="d-flex align-items-center gap-2"
              style={{
                fontSize: "13px",
                color: "var(--gyg-text-secondary)",
              }}
            >
              <Link
                to="/"
                style={{ color: "var(--gyg-navy)", fontWeight: 600 }}
              >
                Home
              </Link>

              <i
                className="fa-solid fa-chevron-right"
                style={{
                  fontSize: "10px",
                  color: "var(--gyg-text-muted)",
                }}
              ></i>

              <Link
                to="/Food"
                style={{ color: "var(--gyg-navy)", fontWeight: 600 }}
              >
                Food & Recipes
              </Link>

              <i
                className="fa-solid fa-chevron-right"
                style={{
                  fontSize: "10px",
                  color: "var(--gyg-text-muted)",
                }}
              ></i>

              <span
                style={{ color: "var(--gyg-coral)", fontWeight: 700 }}
              >
                {food?.name || "Recipe Details"}
              </span>
            </div>

            <Link
              to="/Food"
              className="gyg-btn-outline"
              style={{ padding: "8px 16px", fontSize: "13px" }}
            >
              <i className="fa-solid fa-arrow-left"></i>
              Back to Food
            </Link>
          </div>

          {/* Loading */}
          {loading && (
            <div className="gyg-card text-center py-5">
              <div
                className="spinner-border text-warning"
                style={{ width: "2.5rem", height: "2.5rem" }}
              ></div>
              <p className="text-muted mt-3">
                Loading recipe details...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="gyg-card text-center p-5">
              <i className="fa-solid fa-triangle-exclamation text-danger fs-1 mb-3"></i>

              <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>
                Something went wrong
              </h4>

              <p className="text-secondary mb-4">{error}</p>

              <div className="d-flex justify-content-center gap-2">
                <button
                  type="button"
                  className="gyg-btn-primary"
                  onClick={fetchFood}
                  disabled={deleting}
                >
                  <i className="fa-solid fa-rotate-right"></i> Try Again
                </button>

                <Link to="/Food" className="gyg-btn-outline">
                  Back to Food
                </Link>
              </div>
            </div>
          )}

          {/* Recipe Content Showcase */}
          {!loading && !error && food && (
            <div
              className="gyg-card overflow-hidden"
              style={{ borderRadius: "24px" }}
            >
              <div className="row g-0">
                {/* Media Column */}
                <div
                  className="col-12 col-lg-5 border-end"
                  style={{ borderColor: "var(--gyg-border)" }}
                >
                  <div
                    className="position-relative h-100"
                    style={{
                      minHeight: "420px",
                      background: "var(--gyg-navy)",
                    }}
                  >
                    <img
                      src={food.image}
                      alt={food.name}
                      className="w-100 h-100"
                      loading="lazy"
                      style={{
                        objectFit: "cover",
                        minHeight: "420px",
                        display: "block",
                      }}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src =
                          "https://placehold.co/600x700?text=Recipe";
                      }}
                    />

                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(to top, rgba(26,43,73,0.92) 0%, rgba(26,43,73,0.15) 50%, rgba(26,43,73,0.3) 100%)",
                      }}
                    />

                    <div className="position-absolute top-0 start-0 m-3 d-flex gap-2">
                      <span
                        className="gyg-pill gyg-pill-coral"
                        style={{ background: "rgba(255,255,255,0.95)" }}
                      >
                        <i className="fa-solid fa-utensils"></i>
                        {food.cuisine || "Recipe"}
                      </span>

                      <span
                        className="gyg-pill gyg-pill-neutral"
                        style={{ background: "rgba(255,255,255,0.95)" }}
                      >
                        {food.difficulty || "Easy"}
                      </span>
                    </div>

                    <div className="position-absolute bottom-0 start-0 end-0 p-4 text-white">
                      <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                        <span
                          className="gyg-pill gyg-pill-neutral"
                          style={{
                            background: "rgba(255,255,255,0.2)",
                            color: "#ffffff",
                          }}
                        >
                          <i className="fa-regular fa-clock me-1"></i>
                          {(Number(food.prepTimeMinutes) || 0) +
                            (Number(food.cookTimeMinutes) || 0)}{" "}
                          min total
                        </span>

                        <span
                          className="gyg-pill gyg-pill-neutral"
                          style={{
                            background: "rgba(255,255,255,0.2)",
                            color: "#ffffff",
                          }}
                        >
                          <i className="fa-solid fa-fire me-1"></i>
                          {food.caloriesPerServing || 250} cal / serving
                        </span>
                      </div>

                      <h2
                        style={{
                          fontSize: "clamp(24px, 3.2vw, 36px)",
                          fontWeight: 800,
                          color: "#ffffff",
                          letterSpacing: "-0.03em",
                          margin: "4px 0",
                        }}
                      >
                        {food.name}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Information & Instructions Column */}
                <div className="col-12 col-lg-7">
                  <div className="p-4 p-md-5 d-flex flex-column h-100">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                      <div>
                        <span
                          className="gyg-section-kicker"
                          style={{ color: "#ea580c" }}
                        >
                          CULINARY EXPERIENCE
                        </span>

                        <h3
                          style={{
                            fontSize: "24px",
                            fontWeight: 800,
                            color: "var(--gyg-navy)",
                            margin: 0,
                          }}
                        >
                          {food.name}
                        </h3>
                      </div>

                      <div
                        className="gyg-rating"
                        style={{
                          fontSize: "14px",
                          background: "var(--gyg-surface-subtle)",
                          padding: "5px 14px",
                          borderRadius: "9999px",
                        }}
                      >
                        <i className="fa-solid fa-star"></i>

                        <strong style={{ color: "var(--gyg-navy)" }}>
                          {food.rating || "Popular"}
                        </strong>

                        <span className="gyg-rating-count">
                          (Community rating)
                        </span>
                      </div>
                    </div>

                    {/* Overview Stats Strip */}
                    <div className="row g-2 mb-4">
                      <div className="col-6 col-sm-3">
                        <div
                          className="p-3 rounded-3 text-center"
                          style={{
                            background: "var(--gyg-surface-subtle, #f1f4f8)",
                          }}
                        >
                          <i className="fa-regular fa-clock text-primary mb-1"></i>
                          <small
                            className="d-block text-muted"
                            style={{ fontSize: "11px", fontWeight: 700 }}
                          >
                            PREP TIME
                          </small>
                          <strong
                            style={{
                              color: "var(--gyg-navy)",
                              fontSize: "14px",
                            }}
                          >
                            {food.prepTimeMinutes ?? "N/A"} min
                          </strong>
                        </div>
                      </div>

                      <div className="col-6 col-sm-3">
                        <div
                          className="p-3 rounded-3 text-center"
                          style={{
                            background: "var(--gyg-surface-subtle, #f1f4f8)",
                          }}
                        >
                          <i className="fa-solid fa-fire-burner text-danger mb-1"></i>
                          <small
                            className="d-block text-muted"
                            style={{ fontSize: "11px", fontWeight: 700 }}
                          >
                            COOK TIME
                          </small>
                          <strong
                            style={{
                              color: "var(--gyg-navy)",
                              fontSize: "14px",
                            }}
                          >
                            {food.cookTimeMinutes ?? "N/A"} min
                          </strong>
                        </div>
                      </div>

                      <div className="col-6 col-sm-3">
                        <div
                          className="p-3 rounded-3 text-center"
                          style={{
                            background: "var(--gyg-surface-subtle, #f1f4f8)",
                          }}
                        >
                          <i className="fa-solid fa-users text-success mb-1"></i>
                          <small
                            className="d-block text-muted"
                            style={{ fontSize: "11px", fontWeight: 700 }}
                          >
                            SERVINGS
                          </small>
                          <strong
                            style={{
                              color: "var(--gyg-navy)",
                              fontSize: "14px",
                            }}
                          >
                            {food.servings ?? "N/A"} people
                          </strong>
                        </div>
                      </div>

                      <div className="col-6 col-sm-3">
                        <div
                          className="p-3 rounded-3 text-center"
                          style={{
                            background: "var(--gyg-surface-subtle, #f1f4f8)",
                          }}
                        >
                          <i className="fa-solid fa-gauge-high text-warning mb-1"></i>
                          <small
                            className="d-block text-muted"
                            style={{ fontSize: "11px", fontWeight: 700 }}
                          >
                            DIFFICULTY
                          </small>
                          <strong
                            style={{
                              color: "var(--gyg-navy)",
                              fontSize: "14px",
                            }}
                          >
                            {food.difficulty || "Easy"}
                          </strong>
                        </div>
                      </div>
                    </div>

                    {/* Ingredients Section */}
                    {ingredients.length > 0 && (
                      <div className="mb-4">
                        <h5
                          style={{
                            fontWeight: 800,
                            color: "var(--gyg-navy)",
                            marginBottom: "12px",
                            fontSize: "17px",
                          }}
                        >
                          <i
                            className="fa-solid fa-list-check me-2"
                            style={{ color: "var(--gyg-coral)" }}
                          ></i>
                          Required Ingredients ({ingredients.length})
                        </h5>

                        <div className="row g-2">
                          {ingredients.map((item, idx) => (
                            <div className="col-12 col-sm-6" key={idx}>
                              <div
                                className="p-2 px-3 rounded-2 d-flex align-items-center gap-2"
                                style={{
                                  background:
                                    "var(--gyg-surface-subtle, #f1f4f8)",
                                  fontSize: "13.5px",
                                  color: "var(--gyg-navy)",
                                }}
                              >
                                <i
                                  className="fa-solid fa-check text-success"
                                  style={{ fontSize: "12px" }}
                                ></i>
                                <span>{item}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Instructions Section */}
                    {instructions.length > 0 && (
                      <div className="mb-4">
                        <h5
                          style={{
                            fontWeight: 800,
                            color: "var(--gyg-navy)",
                            marginBottom: "12px",
                            fontSize: "17px",
                          }}
                        >
                          <i
                            className="fa-solid fa-book-open me-2"
                            style={{ color: "var(--gyg-coral)" }}
                          ></i>
                          Cooking Instructions
                        </h5>

                        <div className="d-flex flex-column gap-2">
                          {instructions.map((step, idx) => (
                            <div
                              key={idx}
                              className="p-3 rounded-3 d-flex gap-3"
                              style={{
                                background: "#ffffff",
                                border:
                                  "1px solid var(--gyg-border-subtle)",
                              }}
                            >
                              <span
                                className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                style={{
                                  width: "26px",
                                  height: "26px",
                                  background: "var(--gyg-coral-subtle)",
                                  color: "var(--gyg-coral)",
                                  fontSize: "12px",
                                  fontWeight: 800,
                                }}
                              >
                                {idx + 1}
                              </span>

                              <div
                                style={{
                                  fontSize: "14px",
                                  lineHeight: 1.6,
                                  color: "var(--gyg-text-secondary)",
                                }}
                              >
                                {step}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Toolbar */}
                    <div
                      className="mt-auto pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3"
                      style={{ borderColor: "var(--gyg-border)" }}
                    >
                      <Link to="/Food" className="gyg-btn-outline">
                        <i className="fa-solid fa-arrow-left"></i>
                        Back to Food
                      </Link>

                      <button
                        type="button"
                        onClick={deleteFood}
                        disabled={deleting}
                        className="btn d-inline-flex align-items-center gap-2"
                        style={{
                          background: "#fff1f1",
                          color: "#dc2626",
                          border: "1px solid #fecaca",
                          borderRadius: "9999px",
                          fontWeight: 700,
                          fontSize: "14px",
                          padding: "10px 18px",
                        }}
                      >
                        <i className="fa-regular fa-trash-can"></i>
                        Delete Recipe
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && food && (
        <div
          className="food-delete-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) {
              setShowDeleteModal(false);
            }
          }}
        >
          <div
            className="food-delete-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="food-delete-title"
            aria-describedby="food-delete-description"
          >
            <div className="food-delete-content">
              {/* Modal Header */}
              <div className="food-delete-header">
                <div className="food-delete-icon">
                  <i className="fa-solid fa-trash-can"></i>
                </div>

                <button
                  type="button"
                  className="food-delete-close"
                  aria-label="Close"
                  disabled={deleting}
                  onClick={() => setShowDeleteModal(false)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              {/* Modal Body */}
              <div className="food-delete-body">
                <h5 id="food-delete-title">Delete Recipe?</h5>

                <p
                  id="food-delete-description"
                  className="food-delete-message"
                >
                  Are you sure you want to delete this recipe?
                </p>

                <p className="food-delete-name">"{food.name}"</p>

                <p className="food-delete-warning">
                  This action cannot be undone.
                </p>

                <div className="food-delete-actions">
                  <button
                    type="button"
                    className="food-cancel-btn"
                    disabled={deleting}
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="food-confirm-btn"
                    onClick={confirmDeleteFood}
                    disabled={deleting}
                  >
                    {deleting ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      <i className="fa-solid fa-trash-can"></i>
                    )}
                    {deleting ? "Deleting..." : "Delete Recipe"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CSS */}
      <style>{`
        .food-delete-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.58);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          animation: foodBackdropIn 0.2s ease;
        }

        .food-delete-dialog {
          width: 100%;
          max-width: 420px;
          margin: auto;
          animation: foodModalIn 0.22s ease;
        }

        .food-delete-content {
          width: 100%;
          box-sizing: border-box;
          overflow: hidden;
          background: #ffffff;
          border: 1px solid #e8edf4;
          border-radius: 20px;
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
        }

        .food-delete-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 22px 22px 0;
          box-sizing: border-box;
        }

        .food-delete-icon {
          width: 50px;
          height: 50px;
          min-width: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          background: #fff1f2;
          color: #dc2626;
          font-size: 21px;
        }

        .food-delete-close {
          width: 36px;
          height: 36px;
          min-width: 36px;
          padding: 0;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #e2e8f0;
          border-radius: 50%;
          background: #f8fafc;
          color: #64748b;
          font-size: 19px;
          line-height: 1;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .food-delete-close:hover:not(:disabled) {
          background: #fee2e2;
          border-color: #fecaca;
          color: #dc2626;
          transform: rotate(90deg);
        }

        .food-delete-close:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .food-delete-body {
          padding: 22px 24px 26px;
          text-align: center;
        }

        .food-delete-body h5 {
          margin: 0 0 12px;
          color: #1a2b49;
          font-size: 23px;
          font-weight: 800;
          line-height: 1.3;
        }

        .food-delete-message {
          margin: 0 0 5px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
        }

        .food-delete-name {
          margin: 0 0 12px;
          color: #1a2b49;
          font-size: 15px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .food-delete-warning {
          margin: 0 0 24px;
          color: #94a3b8;
          font-size: 12px;
        }

        .food-delete-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .food-delete-actions button {
          min-height: 44px;
          padding: 10px 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .food-cancel-btn {
          color: #475569;
          background: #ffffff;
          border: 1px solid #dbe2ea;
        }

        .food-cancel-btn:hover:not(:disabled) {
          background: #f1f5f9;
        }

        .food-confirm-btn {
          color: #ffffff;
          background: #dc2626;
          border: 1px solid #dc2626;
        }

        .food-confirm-btn:hover:not(:disabled) {
          background: #b91c1c;
          border-color: #b91c1c;
        }

        .food-delete-actions button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @keyframes foodBackdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes foodModalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 400px) {
          .food-delete-header {
            padding: 18px 18px 0;
          }

          .food-delete-body {
            padding: 20px 18px 22px;
          }

          .food-delete-actions {
            flex-direction: column-reverse;
            align-items: stretch;
          }

          .food-delete-actions button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .food-delete-backdrop,
          .food-delete-dialog {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

export default FoodDetails;