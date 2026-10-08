import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Header() {
  const navigate = useNavigate();
  const [logoutLoading, setLogoutLoading] = useState(false);

  const user = localStorage.getItem("signupUser");

  const handleLogout = () => {
    setLogoutLoading(true);

    setTimeout(() => {
      localStorage.removeItem("signupUser");
      navigate("/");
    }, 5000);
  };

  return (
    <>
      <nav
        className="navbar navbar-expand-lg sticky-top"
        style={{
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid #E5E7EB",
          boxShadow: "0 5px 25px rgba(15,23,42,0.05)",
          zIndex: 1000,
        }}
      >
        <div className="container-fluid px-3 px-md-4 px-lg-5">
          {/* ================= LOGO ================= */}

          <Link
            className="navbar-brand d-flex align-items-center gap-2 fw-bold"
            to="/"
            style={{
              color: "#111827",
              fontSize: "21px",
              letterSpacing: "-0.5px",
            }}
          >
            <div className="d-flex align-items-center justify-content-center rounded-3">
              <img
                src="https://cdn-icons-png.flaticon.com/128/12509/12509272.png"
                alt="Nexora"
                width="28"
                height="28"
              />
            </div>

            <span>Nexora</span>
          </Link>

          {/* ================= MOBILE TOGGLE ================= */}

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavDropdown"
            aria-controls="navbarNavDropdown"
            aria-expanded="false"
            aria-label="Toggle navigation"
            style={{
              fontSize: "15px",
            }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* ================= NAVIGATION ================= */}

          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul
              className="navbar-nav align-items-lg-center w-100"
              style={{
                gap: "3px",
              }}
            >
              {/* ================= DISCOVER ================= */}

              <li className="nav-item">
                <Link
                  className="nav-link px-3"
                  to="/"
                  style={{
                    color: "#374151",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  Discover
                </Link>
              </li>              

              {/* ================= CRUD ================= */}

              <li className="nav-item">
                <Link
                  className="nav-link px-3"
                  to="/Crud"
                  style={{
                    color: "#374151",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  Crud
                </Link>
              </li>

              {/* ================= MORE DROPDOWN ================= */}

              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle px-3"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    color: "#374151",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  More item's
                </a>

                <ul
                  className="dropdown-menu border-0 shadow-lg mt-2 p-2"
                  style={{
                    borderRadius: "14px",
                    minWidth: "190px",
                  }}
                >
                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/Electronics"
                    >
                      <i
                        className="fa-solid fa-laptop me-2"
                        style={{
                          color: "#2563EB",
                        }}
                      ></i>
                      Electronics
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/Vehicle"
                    >
                      <i
                        className="fa-solid fa-car-rear"
                        style={{ color: "#2563EB" }}
                      />{" "}
                      Vehicles
                    </Link>
                  </li>

                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2"
                      to="/Products"
                    >
                      <i
                        className="fa-solid fa-industry"
                        style={{ color: "#2563EB" }}
                      />{" "}
                      Products
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item rounded-2 py-2" to="/Food">
                      <i
                        className="fa-solid fa-utensils me-2"
                        style={{
                          color: "#7C3AED",
                        }}
                      ></i>
                      Food
                    </Link>
                  </li>

                  <li>
                    <hr className="dropdown-divider" />
                  </li>

                  <li>
                    <Link
                      className="dropdown-item rounded-2 py-2 text-secondary "
                      to="#"
                      disabled
                    >
                      <i className="fa-solid fa-grid-2 me-2"></i>
                      Nexora
                    </Link>
                  </li>
                </ul>
              </li>

              {/* ================= RIGHT SIDE ================= */}

              <li className="nav-item ms-lg-auto mt-3 mt-lg-0">
                <div className="d-flex align-items-center gap-3">
                  {/* ================= USER ICON ================= */}

                  <Link
                    className="d-flex align-items-center justify-content-center text-decoration-none"
                    to={user ? "#" : "/Signup"}
                    aria-label={user ? "User Profile" : "Sign Up"}
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      background: "#F3F4F6",
                      border: "1px solid #E5E7EB",
                      color: "#4B5563",
                    }}
                  >
                    <i
                      className="fa-regular fa-user"
                      style={{
                        fontSize: "15px",
                      }}
                    ></i>
                  </Link>

                  {/* ================= LOGOUT ================= */}

                  {user && (
                    <button
                      className="btn rounded-pill px-3"
                      type="button"
                      onClick={handleLogout}
                      disabled={logoutLoading}
                      style={{
                        background: "#111827",
                        color: "#FFFFFF",
                        border: "none",
                        fontSize: "13px",
                        fontWeight: "600",
                      }}
                    >
                      {logoutLoading ? (
                        <div
                          className="spinner-border spinner-border-sm text-danger"
                          role="status"
                        >
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      ) : (
                        <>
                          <i className="fa-solid fa-right-from-bracket me-2"></i>
                          Logout
                        </>
                      )}
                    </button>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;
