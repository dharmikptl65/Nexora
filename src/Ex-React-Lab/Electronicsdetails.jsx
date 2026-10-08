import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

function ElectronicsDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apiurl = "https://dummyjson.com/products/" + id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(apiurl)
      .then((res) => res.json())
      .then((res) => {
        console.log("Electronics Details =", res);
        setProduct(res);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error =", error);
        setLoading(false);
      });
  }, [id]);

  return (
    <>
      {/* =========================================================
          PAGE
      ========================================================= */}
      <div
        style={{
          background: "#F7F8FC",
          minHeight: "100vh",
          padding: "65px 0",
        }}
      >
        <div className="container">
          {/* =====================================================
              TOP HEADER
          ===================================================== */}
          <div className="row align-items-end mb-4">
            <div className="col-12 col-lg-8">
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                style={{
                  background: "#EEF4FF",
                  color: "#2563EB",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "1.7px",
                }}
              >
                <i className="fa-solid fa-laptop"></i>
                NEXORA / PRODUCT DETAILS
              </div>

              <h1
                className="fw-bold mb-2"
                style={{
                  color: "#111827",
                  fontSize: "clamp(34px, 5vw, 55px)",
                  letterSpacing: "-1.5px",
                }}
              >
                Product
                <span
                  style={{
                    marginLeft: "10px",
                    background:
                      "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Details.
                </span>
              </h1>

              <p
                className="mb-0"
                style={{
                  color: "#6B7280",
                  lineHeight: "1.7",
                  maxWidth: "600px",
                }}
              >
                Explore complete product information, pricing, availability and
                specifications.
              </p>
            </div>

            <div className="col-12 col-lg-4 mt-3 mt-lg-0 text-lg-end">
              <Link
                to="/Electronics"
                className="btn rounded-pill px-4 py-2"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  color: "#374151",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Back to Collection
              </Link>
            </div>
          </div>

          {/* =====================================================
              LOADING
          ===================================================== */}
          {loading ? (
            <div
              className="rounded-4 overflow-hidden"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E7EB",
                boxShadow: "0 12px 40px rgba(15,23,42,.06)",
              }}
            >
              <div className="row g-0">
                {/* IMAGE SKELETON */}
                <div className="col-12 col-lg-5">
                  <div
                    className="placeholder-glow bg-light"
                    style={{
                      minHeight: "500px",
                    }}
                  >
                    <span className="placeholder w-100 h-100"></span>
                  </div>
                </div>

                {/* DETAILS SKELETON */}
                <div className="col-12 col-lg-7">
                  <div className="p-4 p-md-5">
                    <h2 className="placeholder-glow mb-3">
                      <span className="placeholder col-9"></span>
                    </h2>

                    <p className="placeholder-glow mb-4">
                      <span className="placeholder col-4"></span>
                    </p>

                    <p className="placeholder-glow mb-3">
                      <span className="placeholder col-7"></span>
                    </p>

                    <h3 className="placeholder-glow mb-4">
                      <span className="placeholder col-3"></span>
                    </h3>

                    <p className="placeholder-glow">
                      <span className="placeholder col-12"></span>
                    </p>

                    <p className="placeholder-glow">
                      <span className="placeholder col-10"></span>
                    </p>

                    <p className="placeholder-glow">
                      <span className="placeholder col-8"></span>
                    </p>

                    <div
                      className="placeholder-glow mt-4"
                      style={{ height: "45px" }}
                    >
                      <span className="placeholder col-5 h-100 rounded-3"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : product ? (
            /* ===================================================
               PRODUCT DETAILS
            =================================================== */
            <>
              <div
                className="rounded-4 overflow-hidden"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  boxShadow: "0 18px 50px rgba(15,23,42,.07)",
                }}
              >
                <div className="row g-0">
                  {/* =================================================
                      PRODUCT IMAGE
                  ================================================= */}
                  <div className="col-12 col-lg-5">
                    <div
                      className="h-100 d-flex align-items-center justify-content-center position-relative"
                      style={{
                        minHeight: "500px",
                        background:
                          "linear-gradient(145deg, #F8FAFC 0%, #EEF4FF 100%)",
                        padding: "35px",
                      }}
                    >
                      {/* Decorative Circle */}
                      <div
                        style={{
                          position: "absolute",
                          width: "260px",
                          height: "260px",
                          borderRadius: "50%",
                          background:
                            "linear-gradient(135deg, rgba(37,99,235,.10), rgba(124,58,237,.10))",
                          filter: "blur(3px)",
                        }}
                      ></div>

                      <img
                        src={product.thumbnail}
                        className="img-fluid position-relative"
                        alt={product.title}
                        style={{
                          width: "100%",
                          maxWidth: "440px",
                          height: "440px",
                          objectFit: "contain",
                          zIndex: 2,
                          filter: "drop-shadow(0 25px 25px rgba(15,23,42,.12))",
                        }}
                      />

                      {/* Category */}
                      <div
                        className="position-absolute top-0 start-0 m-4 px-3 py-2 rounded-pill"
                        style={{
                          background: "#FFFFFF",
                          border: "1px solid #E5E7EB",
                          color: "#374151",
                          fontSize: "11px",
                          fontWeight: "700",
                          zIndex: 3,
                        }}
                      >
                        <i
                          className="fa-solid fa-tag me-2"
                          style={{ color: "#2563EB" }}
                        ></i>
                        {product.category}
                      </div>
                    </div>
                  </div>

                  {/* =================================================
                      PRODUCT INFORMATION
                  ================================================= */}
                  <div className="col-12 col-lg-7">
                    <div className="p-4 p-md-5">
                      {/* Small Label */}
                      <div
                        className="mb-3"
                        style={{
                          color: "#6B7280",
                          fontSize: "11px",
                          fontWeight: "800",
                          letterSpacing: "1.5px",
                        }}
                      >
                        PRODUCT INFORMATION
                      </div>

                      {/* Product Name */}
                      <h2
                        className="fw-bold mb-3"
                        style={{
                          color: "#111827",
                          fontSize: "clamp(28px, 4vw, 44px)",
                          lineHeight: "1.1",
                          letterSpacing: "-1px",
                        }}
                      >
                        {product.title}
                      </h2>

                      {/* Brand */}
                      <div className="d-flex align-items-center flex-wrap gap-2 mb-4">
                        <span
                          style={{
                            color: "#6B7280",
                            fontSize: "13px",
                          }}
                        >
                          Brand
                        </span>

                        <span
                          className="px-3 py-1 rounded-pill"
                          style={{
                            background: "#F3F4F6",
                            color: "#111827",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          {product.brand || "N/A"}
                        </span>
                      </div>

                      {/* Rating + Availability */}
                      <div className="d-flex flex-wrap gap-2 mb-4">
                        <span
                          className="px-3 py-2 rounded-pill"
                          style={{
                            background: "#FFF7ED",
                            color: "#C2410C",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          <i
                            className="fa-solid fa-star me-2"
                            style={{ color: "#F59E0B" }}
                          ></i>
                          {product.rating} Rating
                        </span>

                        <span
                          className="px-3 py-2 rounded-pill"
                          style={{
                            background: "#ECFDF5",
                            color: "#047857",
                            fontSize: "12px",
                            fontWeight: "700",
                          }}
                        >
                          <i className="fa-solid fa-circle-check me-2"></i>
                          {product.availabilityStatus}
                        </span>
                      </div>

                      {/* Price */}
                      <div
                        className="mb-4 pb-4"
                        style={{
                          borderBottom: "1px solid #E5E7EB",
                        }}
                      >
                        <div
                          style={{
                            color: "#9CA3AF",
                            fontSize: "12px",
                            marginBottom: "4px",
                          }}
                        >
                          Current Price
                        </div>

                        <div
                          className="fw-bold"
                          style={{
                            color: "#2563EB",
                            fontSize: "36px",
                            letterSpacing: "-1px",
                          }}
                        >
                          ₹{product.price}
                        </div>

                        <div
                          style={{
                            color: "#059669",
                            fontSize: "12px",
                            fontWeight: "600",
                          }}
                        >
                          {product.discountPercentage}% discount available
                        </div>
                      </div>

                      {/* Description */}
                      <p
                        className="mb-4"
                        style={{
                          color: "#6B7280",
                          fontSize: "14px",
                          lineHeight: "1.8",
                        }}
                      >
                        {product.description}
                      </p>

                      {/* =================================================
                          QUICK INFORMATION
                      ================================================= */}
                      <div className="row g-2 mb-4">
                        {/* Stock */}
                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 rounded-3 h-100"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              style={{
                                color: "#9CA3AF",
                                fontSize: "11px",
                                marginBottom: "5px",
                              }}
                            >
                              STOCK
                            </div>

                            <div
                              className="fw-bold"
                              style={{
                                color: "#111827",
                                fontSize: "15px",
                              }}
                            >
                              {product.stock}
                            </div>
                          </div>
                        </div>

                        {/* Minimum Order */}
                        <div className="col-6 col-md-4">
                          <div
                            className="p-3 rounded-3 h-100"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              style={{
                                color: "#9CA3AF",
                                fontSize: "11px",
                                marginBottom: "5px",
                              }}
                            >
                              MIN ORDER
                            </div>

                            <div
                              className="fw-bold"
                              style={{
                                color: "#111827",
                                fontSize: "15px",
                              }}
                            >
                              {product.minimumOrderQuantity}
                            </div>
                          </div>
                        </div>

                        {/* Discount */}
                        <div className="col-12 col-md-4">
                          <div
                            className="p-3 rounded-3 h-100"
                            style={{
                              background: "#F7F8FC",
                              border: "1px solid #E5E7EB",
                            }}
                          >
                            <div
                              style={{
                                color: "#9CA3AF",
                                fontSize: "11px",
                                marginBottom: "5px",
                              }}
                            >
                              DISCOUNT
                            </div>

                            <div
                              className="fw-bold"
                              style={{
                                color: "#059669",
                                fontSize: "15px",
                              }}
                            >
                              {product.discountPercentage}%
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* =================================================
                          SHIPPING / WARRANTY
                      ================================================= */}
                      <div
                        className="rounded-4 p-3 p-md-4 mb-4"
                        style={{
                          background: "#F8FAFC",
                          border: "1px solid #E5E7EB",
                        }}
                      >
                        <div className="row g-3">
                          <div className="col-12 col-md-6">
                            <div className="d-flex gap-3">
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#EEF4FF",
                                  color: "#2563EB",
                                  flexShrink: 0,
                                }}
                              >
                                <i className="fa-solid fa-truck"></i>
                              </div>

                              <div>
                                <small
                                  style={{
                                    color: "#9CA3AF",
                                    fontSize: "10px",
                                    fontWeight: "700",
                                  }}
                                >
                                  SHIPPING
                                </small>

                                <div
                                  style={{
                                    color: "#374151",
                                    fontSize: "12px",
                                    lineHeight: "1.5",
                                  }}
                                >
                                  {product.shippingInformation}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="col-12 col-md-6">
                            <div className="d-flex gap-3">
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#F3E8FF",
                                  color: "#7C3AED",
                                  flexShrink: 0,
                                }}
                              >
                                <i className="fa-solid fa-shield-halved"></i>
                              </div>

                              <div>
                                <small
                                  style={{
                                    color: "#9CA3AF",
                                    fontSize: "10px",
                                    fontWeight: "700",
                                  }}
                                >
                                  WARRANTY
                                </small>

                                <div
                                  style={{
                                    color: "#374151",
                                    fontSize: "12px",
                                    lineHeight: "1.5",
                                  }}
                                >
                                  {product.warrantyInformation}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* =================================================
                          ACTION BUTTONS
                      ================================================= */}
                      <div className="d-flex flex-column flex-sm-row gap-2">
                        <Link
                          to="/Electronics"
                          className="btn rounded-3 px-4 py-3"
                          style={{
                            background: "#111827",
                            color: "#FFFFFF",
                            border: "none",
                            fontSize: "13px",
                            fontWeight: "600",
                          }}
                        >
                          <i className="fa-solid fa-arrow-left me-2"></i>
                          Back to Electronics
                        </Link>

                        <button
                          className="btn rounded-3 px-4 py-3"
                          onClick={() => {
                            fetch(apiurl, {
                              method: "DELETE",
                            })
                              .then((res) => res.json())
                              .then((res) => {
                                console.log("Deleted =", res);
                                navigate("/Electronics");
                              });
                          }}
                          style={{
                            background: "#FFF1F2",
                            color: "#E11D48",
                            border: "1px solid #FECDD3",
                            fontSize: "13px",
                            fontWeight: "600",
                          }}
                        >
                          <i className="fa-solid fa-trash me-2"></i>
                          Delete Product
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* =====================================================
                  BOTTOM DARK INFORMATION
              ===================================================== */}
              <div className="row g-3 mt-3">
                <div className="col-12 col-md-4">
                  <div
                    className="rounded-4 p-4 h-100"
                    style={{
                      background: "#111827",
                    }}
                  >
                    <i
                      className="fa-solid fa-box-open mb-3"
                      style={{
                        color: "#60A5FA",
                        fontSize: "22px",
                      }}
                    ></i>

                    <h5
                      className="fw-bold text-white mb-2"
                      style={{ fontSize: "17px" }}
                    >
                      Product Availability
                    </h5>

                    <p
                      className="mb-0"
                      style={{
                        color: "#9CA3AF",
                        fontSize: "12px",
                        lineHeight: "1.7",
                      }}
                    >
                      Current stock and availability information is displayed
                      directly from the product API.
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div
                    className="rounded-4 p-4 h-100"
                    style={{
                      background: "#111827",
                    }}
                  >
                    <i
                      className="fa-solid fa-truck-fast mb-3"
                      style={{
                        color: "#A78BFA",
                        fontSize: "22px",
                      }}
                    ></i>

                    <h5
                      className="fw-bold text-white mb-2"
                      style={{ fontSize: "17px" }}
                    >
                      Shipping Details
                    </h5>

                    <p
                      className="mb-0"
                      style={{
                        color: "#9CA3AF",
                        fontSize: "12px",
                        lineHeight: "1.7",
                      }}
                    >
                      Check the available shipping information before exploring
                      the product further.
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div
                    className="rounded-4 p-4 h-100"
                    style={{
                      background: "#111827",
                    }}
                  >
                    <i
                      className="fa-solid fa-circle-info mb-3"
                      style={{
                        color: "#34D399",
                        fontSize: "22px",
                      }}
                    ></i>

                    <h5
                      className="fw-bold text-white mb-2"
                      style={{ fontSize: "17px" }}
                    >
                      Product Information
                    </h5>

                    <p
                      className="mb-0"
                      style={{
                        color: "#9CA3AF",
                        fontSize: "12px",
                        lineHeight: "1.7",
                      }}
                    >
                      Brand, rating, price, stock, warranty and other details
                      are available above.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* ===================================================
               NOT FOUND
            =================================================== */
            <div
              className="rounded-4 p-5 text-center"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E5E7EB",
                boxShadow: "0 10px 35px rgba(15,23,42,.05)",
              }}
            >
              <div
                className="mx-auto mb-4 d-flex align-items-center justify-content-center rounded-circle"
                style={{
                  width: "65px",
                  height: "65px",
                  background: "#FFF1F2",
                  color: "#E11D48",
                  fontSize: "24px",
                }}
              >
                <i className="fa-solid fa-box-open"></i>
              </div>

              <h3 className="fw-bold mb-2" style={{ color: "#111827" }}>
                Product Not Found
              </h3>

              <p
                className="mb-4"
                style={{
                  color: "#6B7280",
                }}
              >
                The requested electronics product could not be found.
              </p>

              <Link
                to="/Electronics"
                className="btn rounded-pill px-4 py-2 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #2563EB, #4F46E5, #7C3AED)",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Back to Electronics
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ElectronicsDetails;
