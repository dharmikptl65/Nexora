import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const apiurl = "https://dummyjson.com/recipes/" + id;

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    fetch(apiurl)
      .then((res) => res.json())
      .then((res) => {
        setFood(res);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  const brandGradient =
    "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)";

  return (
    <>
      {/* =========================================================
          PAGE
      ========================================================= */}

      <div
        style={{
          background: "#F7F8FC",
          minHeight: "100vh",
          paddingTop: "55px",
          paddingBottom: "70px",
        }}
      >
        <div className="container">
          {/* =====================================================
              HEADER
          ===================================================== */}

          <div className="row align-items-end g-4 mb-5">
            <div className="col-lg-8">
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                style={{
                  background: "#EEF4FF",
                  color: "#2563EB",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "1.5px",
                }}
              >
                <i className="fa-solid fa-utensils"></i>
                RECIPE DETAILS
              </div>

              <h1
                className="fw-bold mb-2"
                style={{
                  color: "#111827",
                  fontSize: "clamp(34px, 5vw, 58px)",
                  letterSpacing: "-2px",
                  lineHeight: "1.05",
                }}
              >
                Food Details.
              </h1>

              <p
                className="mb-0"
                style={{
                  color: "#6B7280",
                  fontSize: "16px",
                  lineHeight: "1.7",
                  maxWidth: "650px",
                }}
              >
                Explore ingredients, cooking instructions and complete recipe
                information in one place.
              </p>
            </div>

            <div className="col-lg-4">
              <div className="d-flex justify-content-lg-end">
                <Link
                  to="/Food"
                  className="btn rounded-pill px-4 py-2 text-decoration-none"
                  style={{
                    background: "#FFFFFF",
                    color: "#374151",
                    border: "1px solid #E5E7EB",
                    fontSize: "13px",
                    fontWeight: "700",
                    boxShadow: "0 8px 25px rgba(15,23,42,0.05)",
                  }}
                >
                  <i className="fa-solid fa-arrow-left me-2"></i>
                  Back to Food
                </Link>
              </div>
            </div>
          </div>

          {/* =====================================================
              LOADING
          ===================================================== */}

          {loading ? (
            <div
              className="bg-white overflow-hidden"
              style={{
                borderRadius: "28px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 20px 60px rgba(15,23,42,0.07)",
              }}
            >
              <div className="row g-0">
                {/* IMAGE SKELETON */}

                <div className="col-lg-5">
                  <div
                    className="placeholder-glow"
                    style={{
                      minHeight: "520px",
                      background: "#EEF1F5",
                    }}
                  >
                    <span className="placeholder w-100 h-100"></span>
                  </div>
                </div>

                {/* CONTENT SKELETON */}

                <div className="col-lg-7">
                  <div className="p-4 p-md-5">
                    <div className="placeholder-glow mb-4">
                      <span className="placeholder col-8 py-3"></span>
                    </div>

                    <div className="placeholder-glow mb-4">
                      <span className="placeholder col-3"></span>
                    </div>

                    <div className="row g-3 mb-4">
                      <div className="col-6">
                        <div className="placeholder-glow">
                          <span className="placeholder col-10 py-4"></span>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="placeholder-glow">
                          <span className="placeholder col-10 py-4"></span>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="placeholder-glow">
                          <span className="placeholder col-10 py-4"></span>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="placeholder-glow">
                          <span className="placeholder col-10 py-4"></span>
                        </div>
                      </div>
                    </div>

                    <div className="placeholder-glow mb-3">
                      <span className="placeholder col-4 py-2"></span>
                    </div>

                    <div className="placeholder-glow">
                      <span className="placeholder col-12"></span>
                      <span className="placeholder col-10"></span>
                      <span className="placeholder col-8"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : food ? (
            /* =====================================================
               FOOD DETAILS
            ===================================================== */

            <>
              <div
                className="bg-white overflow-hidden"
                style={{
                  borderRadius: "28px",
                  border: "1px solid #E5E7EB",
                  boxShadow: "0 25px 70px rgba(15,23,42,0.08)",
                }}
              >
                <div className="row g-0">
                  {/* =================================================
                      IMAGE
                  ================================================= */}

                  <div className="col-lg-5">
                    <div
                      style={{
                        height: "100%",
                        minHeight: "560px",
                        position: "relative",
                        overflow: "hidden",
                        background: "#111827",
                      }}
                    >
                      <img
                        src={food.image}
                        alt={food.name}
                        className="w-100 h-100"
                        style={{
                          minHeight: "560px",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />

                      {/* IMAGE OVERLAY */}

                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(15,23,42,0.82), rgba(15,23,42,0.05) 55%, rgba(15,23,42,0.12))",
                        }}
                      ></div>

                      {/* IMAGE LABEL */}

                      <div
                        style={{
                          position: "absolute",
                          top: "25px",
                          left: "25px",
                          background: "rgba(255,255,255,0.94)",
                          color: "#111827",
                          borderRadius: "50px",
                          padding: "9px 15px",
                          fontSize: "11px",
                          fontWeight: "800",
                          letterSpacing: "0.5px",
                          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                        }}
                      >
                        <i
                          className="fa-solid fa-camera-retro me-2"
                          style={{ color: "#4F46E5" }}
                        ></i>
                        RECIPE
                      </div>

                      {/* BOTTOM IMAGE INFO */}

                      <div
                        style={{
                          position: "absolute",
                          left: "25px",
                          right: "25px",
                          bottom: "25px",
                        }}
                      >
                        <div
                          className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                          style={{
                            background: "rgba(255,255,255,0.14)",
                            border: "1px solid rgba(255,255,255,0.22)",
                            color: "#FFFFFF",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          <i className="fa-solid fa-earth-americas"></i>
                          {food.cuisine}
                        </div>

                        <h2
                          className="text-white fw-bold mb-2"
                          style={{
                            fontSize: "clamp(28px, 4vw, 43px)",
                            letterSpacing: "-1.5px",
                            lineHeight: "1.08",
                          }}
                        >
                          {food.name}
                        </h2>

                        <div
                          className="d-flex align-items-center gap-2"
                          style={{
                            color: "#E5E7EB",
                            fontSize: "13px",
                          }}
                        >
                          <span
                            className="d-flex align-items-center gap-1"
                            style={{ color: "#FBBF24" }}
                          >
                            <i className="fa-solid fa-star"></i>
                            {food.rating}
                          </span>

                          <span style={{ color: "#9CA3AF" }}>•</span>

                          <span>{food.difficulty}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* =================================================
                      DETAILS
                  ================================================= */}

                  <div className="col-lg-7">
                    <div className="p-4 p-md-5">
                      {/* TOP */}

                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                        <div>
                          <div
                            style={{
                              color: "#9CA3AF",
                              fontSize: "10px",
                              fontWeight: "800",
                              letterSpacing: "1.7px",
                              marginBottom: "7px",
                            }}
                          >
                            RECIPE OVERVIEW
                          </div>

                          <h3
                            className="fw-bold mb-0"
                            style={{
                              color: "#111827",
                              fontSize: "25px",
                              letterSpacing: "-0.7px",
                            }}
                          >
                            Everything you need.
                          </h3>
                        </div>

                        <div
                          className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill"
                          style={{
                            background: "#FFF7ED",
                            color: "#EA580C",
                            fontSize: "12px",
                            fontWeight: "800",
                          }}
                        >
                          <i className="fa-solid fa-star"></i>
                          {food.rating} Rating
                        </div>
                      </div>

                      {/* INFO GRID */}

                      <div className="row g-3 mb-5">
                        {/* DIFFICULTY */}

                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 h-100 rounded-4"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                              style={{
                                width: "38px",
                                height: "38px",
                                background: "#EEF4FF",
                                color: "#2563EB",
                              }}
                            >
                              <i className="fa-solid fa-gauge-high"></i>
                            </div>

                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.6px",
                              }}
                            >
                              Difficulty
                            </small>

                            <div
                              className="fw-bold mt-1"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {food.difficulty}
                            </div>
                          </div>
                        </div>

                        {/* PREP TIME */}

                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 h-100 rounded-4"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                              style={{
                                width: "38px",
                                height: "38px",
                                background: "#EEF2FF",
                                color: "#4F46E5",
                              }}
                            >
                              <i className="fa-regular fa-clock"></i>
                            </div>

                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.6px",
                              }}
                            >
                              Prep Time
                            </small>

                            <div
                              className="fw-bold mt-1"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {food.prepTimeMinutes} min
                            </div>
                          </div>
                        </div>

                        {/* COOK TIME */}

                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 h-100 rounded-4"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                              style={{
                                width: "38px",
                                height: "38px",
                                background: "#F3E8FF",
                                color: "#7C3AED",
                              }}
                            >
                              <i className="fa-solid fa-fire-burner"></i>
                            </div>

                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.6px",
                              }}
                            >
                              Cook Time
                            </small>

                            <div
                              className="fw-bold mt-1"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {food.cookTimeMinutes} min
                            </div>
                          </div>
                        </div>

                        {/* SERVINGS */}

                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 h-100 rounded-4"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                              style={{
                                width: "38px",
                                height: "38px",
                                background: "#ECFDF5",
                                color: "#059669",
                              }}
                            >
                              <i className="fa-solid fa-users"></i>
                            </div>

                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.6px",
                              }}
                            >
                              Servings
                            </small>

                            <div
                              className="fw-bold mt-1"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {food.servings} People
                            </div>
                          </div>
                        </div>

                        {/* CALORIES */}

                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 h-100 rounded-4"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                              style={{
                                width: "38px",
                                height: "38px",
                                background: "#FFF7ED",
                                color: "#EA580C",
                              }}
                            >
                              <i className="fa-solid fa-bolt"></i>
                            </div>

                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.6px",
                              }}
                            >
                              Calories
                            </small>

                            <div
                              className="fw-bold mt-1"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {food.caloriesPerServing} cal
                            </div>
                          </div>
                        </div>

                        {/* CUISINE */}

                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 h-100 rounded-4"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                              style={{
                                width: "38px",
                                height: "38px",
                                background: "#FDF2F8",
                                color: "#DB2777",
                              }}
                            >
                              <i className="fa-solid fa-earth-americas"></i>
                            </div>

                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "700",
                                textTransform: "uppercase",
                                letterSpacing: "0.6px",
                              }}
                            >
                              Cuisine
                            </small>

                            <div
                              className="fw-bold mt-1"
                              style={{
                                color: "#111827",
                                fontSize: "14px",
                              }}
                            >
                              {food.cuisine}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* =================================================
                          INGREDIENTS
                      ================================================= */}

                      <div className="mb-5">
                        <div className="d-flex align-items-center gap-3 mb-3">
                          <div
                            className="d-flex align-items-center justify-content-center rounded-3"
                            style={{
                              width: "40px",
                              height: "40px",
                              background: brandGradient,
                              color: "#FFFFFF",
                              boxShadow: "0 8px 20px rgba(79,70,229,0.2)",
                            }}
                          >
                            <i className="fa-solid fa-basket-shopping"></i>
                          </div>

                          <div>
                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "800",
                                letterSpacing: "1.4px",
                              }}
                            >
                              WHAT YOU NEED
                            </small>

                            <h4
                              className="fw-bold mb-0"
                              style={{
                                color: "#111827",
                                fontSize: "21px",
                              }}
                            >
                              Ingredients
                            </h4>
                          </div>
                        </div>

                        <div
                          className="p-3 p-md-4 rounded-4"
                          style={{
                            background: "#F7F8FC",
                            border: "1px solid #E5E7EB",
                          }}
                        >
                          <div className="row g-2">
                            {food.ingredients.map((ingredient, index) => {
                              return (
                                <div className="col-12 col-md-6" key={index}>
                                  <div
                                    className="d-flex align-items-start gap-2 p-2 rounded-3"
                                    style={{
                                      background: "#FFFFFF",
                                      border: "1px solid #E5E7EB",
                                    }}
                                  >
                                    <span
                                      className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                      style={{
                                        width: "24px",
                                        height: "24px",
                                        background: "#EEF4FF",
                                        color: "#2563EB",
                                        fontSize: "10px",
                                        fontWeight: "800",
                                      }}
                                    >
                                      {index + 1}
                                    </span>

                                    <span
                                      style={{
                                        color: "#374151",
                                        fontSize: "13px",
                                        lineHeight: "1.5",
                                      }}
                                    >
                                      {ingredient}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* =================================================
                          INSTRUCTIONS
                      ================================================= */}

                      <div className="mb-4">
                        <div className="d-flex align-items-center gap-3 mb-3">
                          <div
                            className="d-flex align-items-center justify-content-center rounded-3"
                            style={{
                              width: "40px",
                              height: "40px",
                              background: "#111827",
                              color: "#FFFFFF",
                            }}
                          >
                            <i className="fa-solid fa-list-check"></i>
                          </div>

                          <div>
                            <small
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "800",
                                letterSpacing: "1.4px",
                              }}
                            >
                              STEP BY STEP
                            </small>

                            <h4
                              className="fw-bold mb-0"
                              style={{
                                color: "#111827",
                                fontSize: "21px",
                              }}
                            >
                              Instructions
                            </h4>
                          </div>
                        </div>

                        <div>
                          {food.instructions.map((instruction, index) => {
                            return (
                              <div className="d-flex gap-3 mb-3" key={index}>
                                <div
                                  className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                                  style={{
                                    width: "34px",
                                    height: "34px",
                                    background: "#EEF4FF",
                                    color: "#2563EB",
                                    fontSize: "12px",
                                    fontWeight: "800",
                                  }}
                                >
                                  {index + 1}
                                </div>

                                <div
                                  className="flex-grow-1 p-3 rounded-4"
                                  style={{
                                    background: "#FFFFFF",
                                    border: "1px solid #E5E7EB",
                                  }}
                                >
                                  <p
                                    className="mb-0"
                                    style={{
                                      color: "#4B5563",
                                      fontSize: "13px",
                                      lineHeight: "1.7",
                                    }}
                                  >
                                    {instruction}
                                  </p>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* =================================================
                          ACTIONS
                      ================================================= */}

                      <div
                        className="d-flex flex-wrap gap-2 pt-3"
                        style={{
                          borderTop: "1px solid #E5E7EB",
                        }}
                      >
                        <Link
                          to="/Food"
                          className="btn rounded-pill px-4 py-2 text-decoration-none"
                          style={{
                            background: brandGradient,
                            color: "#FFFFFF",
                            border: "none",
                            fontSize: "13px",
                            fontWeight: "700",
                            boxShadow: "0 8px 22px rgba(79,70,229,0.22)",
                          }}
                        >
                          <i className="fa-solid fa-arrow-left me-2"></i>
                          Back to Food
                        </Link>

                        <button
                          className="btn rounded-pill px-4 py-2"
                          type="button"
                          onClick={() => {
                            fetch(apiurl, {
                              method: "DELETE",
                            })
                              .then((res) => res.json())
                              .then((res) => navigate("/Food"));
                          }}
                          style={{
                            background: "#FFF1F2",
                            color: "#DC2626",
                            border: "1px solid #FECDD3",
                            fontSize: "13px",
                            fontWeight: "700",
                          }}
                        >
                          <i className="fa-solid fa-trash-can me-2"></i>
                          Delete Recipe
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* =======================================================
                  BOTTOM DARK SECTION
              ======================================================= */}

              <div className="row g-3 mt-4">
                <div className="col-md-4">
                  <div
                    className="h-100 p-4 rounded-4"
                    style={{
                      background: "#111827",
                      color: "#FFFFFF",
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                      style={{
                        width: "42px",
                        height: "42px",
                        background: "rgba(37,99,235,0.18)",
                        color: "#93C5FD",
                      }}
                    >
                      <i className="fa-solid fa-kitchen-set"></i>
                    </div>

                    <h5 className="fw-bold mb-2">Cook with confidence.</h5>

                    <p
                      className="mb-0"
                      style={{
                        color: "#9CA3AF",
                        fontSize: "13px",
                        lineHeight: "1.7",
                      }}
                    >
                      Follow every ingredient and instruction step to recreate
                      the recipe with ease.
                    </p>
                  </div>
                </div>

                <div className="col-md-4">
                  <div
                    className="h-100 p-4 rounded-4"
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E5E7EB",
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                      style={{
                        width: "42px",
                        height: "42px",
                        background: "#F3E8FF",
                        color: "#7C3AED",
                      }}
                    >
                      <i className="fa-solid fa-clock"></i>
                    </div>

                    <h5 className="fw-bold mb-2" style={{ color: "#111827" }}>
                      Plan your time.
                    </h5>

                    <p
                      className="mb-0"
                      style={{
                        color: "#6B7280",
                        fontSize: "13px",
                        lineHeight: "1.7",
                      }}
                    >
                      Prep and cooking times help you plan the complete recipe
                      before you start.
                    </p>
                  </div>
                </div>

                <div className="col-md-4">
                  <div
                    className="h-100 p-4 rounded-4"
                    style={{
                      background: brandGradient,
                      color: "#FFFFFF",
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                      style={{
                        width: "42px",
                        height: "42px",
                        background: "rgba(255,255,255,0.14)",
                      }}
                    >
                      <i className="fa-solid fa-heart"></i>
                    </div>

                    <h5 className="fw-bold mb-2">Discover more.</h5>

                    <p
                      className="mb-0"
                      style={{
                        color: "rgba(255,255,255,0.75)",
                        fontSize: "13px",
                        lineHeight: "1.7",
                      }}
                    >
                      Explore more recipes and find something new to cook every
                      day.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* =====================================================
               NOT FOUND
            ===================================================== */

            <div
              className="bg-white text-center p-5 rounded-4"
              style={{
                border: "1px solid #E5E7EB",
                boxShadow: "0 15px 45px rgba(15,23,42,0.06)",
              }}
            >
              <div
                className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-4"
                style={{
                  width: "70px",
                  height: "70px",
                  background: "#FEF2F2",
                  color: "#DC2626",
                  fontSize: "25px",
                }}
              >
                <i className="fa-solid fa-utensils"></i>
              </div>

              <h3 className="fw-bold mb-2" style={{ color: "#111827" }}>
                Food not found.
              </h3>

              <p
                className="mb-4"
                style={{
                  color: "#6B7280",
                  fontSize: "14px",
                }}
              >
                The recipe you're looking for could not be found.
              </p>

              <Link
                to="/Food"
                className="btn rounded-pill px-4 py-2 text-decoration-none"
                style={{
                  background: brandGradient,
                  color: "#FFFFFF",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: "700",
                }}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Back to Food
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default FoodDetails;
