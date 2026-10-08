import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "#FFFFFF",
        color: "#111827",
        borderTop: "1px solid #E5E7EB",
        width: "100%",
        maxWidth: "100%",
        overflow: "hidden",
      }}
    >
      {/* =========================================================
          FOOTER MAIN
      ========================================================= */}
      <div className="container py-5" style={{ maxWidth: "100%" }}>
        <div className="row g-5">
          {/* =====================================================
              BRAND / ABOUT
          ===================================================== */}
          <div className="col-12 col-lg-5">
            <Link
              to="/"
              className="text-decoration-none d-inline-flex align-items-center gap-2 mb-3"
              style={{ maxWidth: "100%" }}
            >
              <div
                className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                style={{
                  width: "42px",
                  height: "42px",
                  background:
                    "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)",
                  boxShadow: "0 7px 20px rgba(79,70,229,.22)",
                }}
              >
                <i
                  className="fa-solid fa-layer-group"
                  style={{
                    color: "#FFFFFF",
                    fontSize: "18px",
                  }}
                ></i>
              </div>

              <span
                className="fw-bold"
                style={{
                  color: "#111827",
                  fontSize: "24px",
                  letterSpacing: "-0.8px",
                }}
              >
                Nexora
              </span>
            </Link>

            <p
              className="mb-4"
              style={{
                color: "#6B7280",
                lineHeight: "1.8",
                maxWidth: "470px",
                overflowWrap: "break-word",
              }}
            >
              A collection of practical React projects, API experiments and
              interactive web experiences — built to learn, explore and create.
            </p>

            {/* Tech Pills */}
            <div className="d-flex flex-wrap gap-2">
              <span
                className="px-3 py-2 rounded-pill"
                style={{
                  background: "#EEF4FF",
                  color: "#2563EB",
                  fontSize: "12px",
                  fontWeight: "700",
                }}
              >
                <i className="fa-brands fa-react me-2"></i>
                React
              </span>

              <span
                className="px-3 py-2 rounded-pill"
                style={{
                  background: "#F3E8FF",
                  color: "#7C3AED",
                  fontSize: "12px",
                  fontWeight: "700",
                }}
              >
                <i className="fa-brands fa-bootstrap me-2"></i>
                Bootstrap
              </span>

              <span
                className="px-3 py-2 rounded-pill"
                style={{
                  background: "#ECFDF5",
                  color: "#059669",
                  fontSize: "12px",
                  fontWeight: "700",
                }}
              >
                <i className="fa-solid fa-code me-2"></i>
                REST API
              </span>
            </div>
          </div>

          {/* =====================================================
              QUICK LINKS
          ===================================================== */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6
              className="fw-bold mb-4"
              style={{
                color: "#111827",
                letterSpacing: "0.3px",
              }}
            >
              Explore
            </h6>

            <ul className="list-unstyled mb-0">
              <li className="mb-3">
                <Link
                  to="/"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-right me-2"></i>
                  Discover
                </Link>
              </li>

              <li className="mb-3">
                <Link
                  to="/Moviecard"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-right me-2"></i>
                  Moviecard
                </Link>
              </li>

              <li className="mb-3">
                <Link
                  to="/Crud"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-right me-2"></i>
                  Students
                </Link>
              </li>

              <li className="mb-3">
                <Link
                  to="/Products"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i className="fa-solid fa-arrow-right me-2"></i>
                  Products
                </Link>
              </li>
            </ul>
          </div>

          {/* =====================================================
              COLLECTIONS
          ===================================================== */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6
              className="fw-bold mb-4"
              style={{
                color: "#111827",
                letterSpacing: "0.3px",
              }}
            >
              Collections
            </h6>

            <ul className="list-unstyled mb-0">
              <li className="mb-3">
                <Link
                  to="/Electronics"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i
                    className="fa-solid fa-laptop me-2"
                    style={{ color: "#2563EB" }}
                  ></i>
                  Electronics
                </Link>
              </li>

              <li className="mb-3">
                <Link
                  to="/Food"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i
                    className="fa-solid fa-utensils me-2"
                    style={{ color: "#7C3AED" }}
                  ></i>
                  Food & Recipes
                </Link>
              </li>

              <li className="mb-3">
                <Link
                  to="/Crud"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i
                    className="fa-solid fa-users me-2"
                    style={{ color: "#059669" }}
                  ></i>
                  Student Data
                </Link>
              </li>

              <li>
                <Link
                  to="/Products"
                  className="text-decoration-none"
                  style={{
                    color: "#6B7280",
                    fontSize: "14px",
                  }}
                >
                  <i
                    className="fa-solid fa-box me-2"
                    style={{ color: "#EA580C" }}
                  ></i>
                  Product Data
                </Link>
              </li>
            </ul>
          </div>

          {/* =====================================================
              NEXORA CARD
          ===================================================== */}
          <div className="col-12 col-md-4 col-lg-3">
            <div
              className="rounded-4 p-4 h-100"
              style={{
                background: "#111827",
                position: "relative",
                overflow: "hidden",
                width: "100%",
                maxWidth: "100%",
              }}
            >
              {/* Glow */}
              <div
                style={{
                  position: "absolute",
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  background: "rgba(79,70,229,.28)",
                  filter: "blur(45px)",
                  top: "-70px",
                  right: "-50px",
                  pointerEvents: "none",
                }}
              />

              <div
                className="position-relative"
                style={{
                  maxWidth: "100%",
                  overflowWrap: "break-word",
                }}
              >
                <span
                  style={{
                    color: "#93C5FD",
                    fontSize: "11px",
                    fontWeight: "800",
                    letterSpacing: "1.8px",
                  }}
                >
                  NEXORA
                </span>

                <h5
                  className="fw-bold text-white mt-2 mb-2"
                  style={{
                    fontSize: "20px",
                    overflowWrap: "break-word",
                  }}
                >
                  Learn. Build. Explore.
                </h5>

                <p
                  className="mb-4"
                  style={{
                    color: "#9CA3AF",
                    fontSize: "13px",
                    lineHeight: "1.7",
                    overflowWrap: "break-word",
                  }}
                >
                  Small projects, real APIs and practical React development come
                  together in one place.
                </p>

                <Link
                  to="/"
                  className="btn rounded-pill px-3 py-2"
                  style={{
                    background:
                      "linear-gradient(135deg, #2563EB, #4F46E5, #7C3AED)",
                    color: "#FFFFFF",
                    border: "none",
                    fontSize: "12px",
                    fontWeight: "600",
                    maxWidth: "100%",
                    whiteSpace: "normal",
                  }}
                >
                  Explore Nexora
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
          DIVIDER
      ========================================================= */}
      <div
        style={{
          height: "1px",
          background: "#E5E7EB",
          width: "100%",
        }}
      ></div>

      {/* =========================================================
          FOOTER BOTTOM
      ========================================================= */}
      <div
        style={{
          background: "#F7F8FC",
          width: "100%",
        }}
      >
        <div className="container py-3" style={{ maxWidth: "100%" }}>
          <div className="row align-items-center g-3">
            {/* Copyright */}
            <div className="col-12 col-md-6 text-center text-md-start">
              <small
                style={{
                  color: "#6B7280",
                  fontSize: "12px",
                }}
              >
                © 2026{" "}
                <span className="fw-bold" style={{ color: "#111827" }}>
                  Nexora
                </span>
                . All rights reserved.
              </small>
            </div>

            {/* Right Side */}
            <div className="col-12 col-md-6">
              <div
                className="d-flex flex-wrap justify-content-center justify-content-md-end align-items-center gap-3"
                style={{
                  maxWidth: "100%",
                }}
              >
                <small
                  style={{
                    color: "#9CA3AF",
                    fontSize: "12px",
                  }}
                >
                  Built with
                </small>

                <span
                  className="d-flex align-items-center gap-2"
                  style={{
                    color: "#374151",
                    fontSize: "12px",
                    fontWeight: "600",
                  }}
                >
                  <i
                    className="fa-brands fa-react"
                    style={{
                      color: "#2563EB",
                      fontSize: "15px",
                    }}
                  ></i>
                  React
                </span>

                <span
                  style={{
                    width: "4px",
                    height: "4px",
                    minWidth: "4px",
                    borderRadius: "50%",
                    background: "#CBD5E1",
                  }}
                ></span>

                <span
                  style={{
                    color: "#374151",
                    fontSize: "12px",
                    fontWeight: "600",
                  }}
                >
                  Bootstrap
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
