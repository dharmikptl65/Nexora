import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const user = localStorage.getItem("signupUser");
  let userData = null;

  try {
    userData = user ? JSON.parse(user) : null;
  } catch {
    userData = null;
  }

  const fullName = userData
    ? `${userData.firstName || ""} ${userData.lastName || ""}`.trim()
    : "";

  const isActive = (path) => location.pathname === path;

  const managePaths = [
    "/Crud",
    "/StudentDetails",
    "/Vehicle",
    "/VehicleDetails",
    "/Electronics",
    "/ElectronicsDetails",
    "/Food",
    "/FoodDetails",
    "/Products",
  ];

  const isManageDataActive = managePaths.some(
    (path) =>
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
  );

  const searchItems = [
    {
      name: "Discover",
      description: "Explore the Nexora home page",
      path: "/",
      keywords: "home discover main",
      icon: "fa-house",
    },
    {
      name: "Community",
      description: "Explore the Nexora community",
      path: "/Community",
      keywords: "community users",
      icon: "fa-users",
    },
    {
      name: "Admin Dashboard",
      description: "View website statistics",
      path: "/Admin",
      keywords: "dashboard admin statistics",
      icon: "fa-chart-line",
    },
    {
      name: "Students CRUD",
      description: "Manage student records",
      path: "/Crud",
      keywords: "student students crud records",
      icon: "fa-user-graduate",
    },
    {
      name: "Vehicle Management",
      description: "Explore vehicle rental details",
      path: "/Vehicle",
      keywords: "vehicle vehicles car rental",
      icon: "fa-car",
    },
    {
      name: "Electronics",
      description: "Browse electronic products",
      path: "/Electronics",
      keywords: "electronics laptop mobile phone",
      icon: "fa-laptop",
    },
    {
      name: "Food & Recipes",
      description: "Explore food and recipes",
      path: "/Food",
      keywords: "food recipe recipes cooking",
      icon: "fa-utensils",
    },
    {
      name: "Products",
      description: "Browse products",
      path: "/Products",
      keywords: "products shop shopping cart",
      icon: "fa-bag-shopping",
    },
    {
      name: "Sign Up",
      description: "Create a Nexora account",
      path: "/Signup",
      keywords: "signup register account user",
      icon: "fa-user-plus",
    },
  ];

  const filteredItems = searchItems.filter((item) => {
    const text = (
      item.name +
      " " +
      item.description +
      " " +
      item.keywords
    ).toLowerCase();

    return text.includes(search.trim().toLowerCase());
  });

  const handleSearch = (item) => {
    navigate(item.path);
    setSearch("");
    setShowSearch(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("signupUser");
    setShowProfile(false);
    navigate("/", { replace: true });
  };

  const handleAccountClick = () => {
    if (user) {
      setShowProfile((previous) => !previous);
    } else {
      navigate("/Signup");
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top py-1"
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid #E5E7EB",
        boxShadow: "0 5px 25px rgba(15,23,42,0.05)",
        zIndex: 1000,
      }}
    >
      <div className="container-fluid px-3 px-md-4 px-lg-5 align-items-center">
        {/* BRAND */}

        <Link
          className="navbar-brand d-flex align-items-center gap-2 fw-bold py-1 me-3"
          to="/"
          style={{
            color: "#111827",
            fontSize: "22px",
            letterSpacing: "-0.5px",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/128/12509/12509272.png"
            alt="Nexora"
            width="30"
            height="30"
          />
          <span>Nexora</span>
        </Link>

        {/* MOBILE TOGGLE */}

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavDropdown"
          aria-controls="navbarNavDropdown"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVIGATION */}

        <div className="collapse navbar-collapse" id="navbarNavDropdown">
          <ul
            className="navbar-nav align-items-lg-center w-100"
            style={{ gap: "2px" }}
          >
            {/* DISCOVER */}

            <li className="nav-item">
              <Link
                className={`nav-link px-2 fw-semibold ${
                  isActive("/") ? "active text-primary" : ""
                }`}
                to="/"
                style={{
                  color: isActive("/") ? undefined : "#374151",
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                }}
              >
                <i className="fa-solid fa-compass me-1"></i>
                Discover
              </Link>
            </li>

            {/* COMMUNITY */}

            <li className="nav-item">
              <Link
                className={`nav-link px-2 fw-semibold ${
                  isActive("/Community") ? "active text-primary" : ""
                }`}
                to="/Community"
                style={{
                  color: isActive("/Community") ? undefined : "#374151",
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                }}
              >
                <i className="fa-solid fa-users me-1"></i>
                Community
              </Link>
            </li>

            {/* MANAGE DATA */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle px-2 fw-semibold border-0 ${
                  isManageDataActive
                    ? "active text-primary bg-primary-subtle rounded-3"
                    : "bg-transparent"
                }`}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{
                  color: isManageDataActive ? undefined : "#374151",
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                }}
              >
                <i className="fa-solid fa-folder-open me-1"></i>
                Manage Data
              </button>

              <ul className="dropdown-menu border-0 shadow-lg mt-2 p-2 rounded-4">
                <li>
                  <h6 className="dropdown-header px-3">
                    DATA MANAGEMENT
                  </h6>
                </li>

                <li>
                  <Link className="dropdown-item rounded-2 py-2" to="/Crud">
                    <i className="fa-solid fa-user-graduate me-2 text-primary"></i>
                    Students CRUD
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item rounded-2 py-2"
                    to="/Vehicle"
                  >
                    <i className="fa-solid fa-car-rear me-2 text-primary"></i>
                    Vehicle Management
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item rounded-2 py-2"
                    to="/Electronics"
                  >
                    <i className="fa-solid fa-laptop me-2 text-primary"></i>
                    Electronics
                  </Link>
                </li>

                <li>
                  <Link className="dropdown-item rounded-2 py-2" to="/Food">
                    <i className="fa-solid fa-utensils me-2 text-primary"></i>
                    Food & Recipes
                  </Link>
                </li>

                <li>
                  <Link
                    className="dropdown-item rounded-2 py-2"
                    to="/Products"
                  >
                    <i className="fa-solid fa-box-open me-2 text-primary"></i>
                    Products
                  </Link>
                </li>
              </ul>
            </li>

            {/* ADMIN DASHBOARD */}

            <li className="nav-item">
              <Link
                to="/Admin"
                className={`nav-link px-2 fw-semibold ${
                  isActive("/Admin") ? "active text-primary" : ""
                }`}
                style={{
                  color: isActive("/Admin") ? undefined : "#374151",
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                }}
              >
                <i className="fa-solid fa-chart-line me-1"></i>
                Admin Dashboard
              </Link>
            </li>

            {/* RIGHT SIDE */}

            <li className="nav-item ms-lg-auto mt-0">
              <div className="d-flex flex-row align-items-center gap-2">
                {/* MODERN SEARCH BAR */}

                <div
                  className="position-relative"
                  style={{ width: "240px", maxWidth: "100%" }}
                >
                  <form
                    className="d-flex align-items-center w-100"
                    role="search"
                    onSubmit={(e) => {
                      e.preventDefault();

                      if (filteredItems.length > 0 && search.trim()) {
                        handleSearch(filteredItems[0]);
                      }
                    }}
                    style={{
                      background: showSearch ? "#ffffff" : "#f8faff",
                      border: showSearch
                        ? "1px solid #818cf8"
                        : "1px solid #e2e8f0",
                      borderRadius: "14px",
                      padding: "9px 12px",
                      boxShadow: showSearch
                        ? "0 0 0 3px rgba(99,102,241,0.10)"
                        : "0 2px 5px rgba(15,23,42,0.02)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <i
                      className="fa-solid fa-magnifying-glass me-2"
                      style={{
                        color: showSearch ? "#4f46e5" : "#64748b",
                        fontSize: "14px",
                        transition: "color 0.2s ease",
                      }}
                    ></i>

                    <input
                      type="search"
                      className="form-control border-0 shadow-none p-0"
                      placeholder="Search anything..."
                      aria-label="Search Nexora pages"
                      value={search}
                      onFocus={() => setShowSearch(true)}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setShowSearch(true);
                      }}
                      style={{
                        minWidth: 0,
                        background: "transparent",
                        fontSize: "12px",
                        color: "#1e293b",
                      }}
                    />

                    {search && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => {
                          setSearch("");
                          setShowSearch(true);
                        }}
                        className="d-flex align-items-center justify-content-center border-0 rounded-circle ms-2"
                        style={{
                          width: "23px",
                          height: "23px",
                          background: "#eef2ff",
                          color: "#4f46e5",
                          flexShrink: 0,
                        }}
                      >
                        <i
                          className="fa-solid fa-xmark"
                          style={{ fontSize: "12px" }}
                        ></i>
                      </button>
                    )}
                  </form>

                  {/* SEARCH RESULTS */}

                  {showSearch && search.trim() && (
                    <div
                      className="position-absolute start-0 bg-white p-2"
                      style={{
                        top: "calc(100% + 10px)",
                        width: "min(340px, 85vw)",
                        maxHeight: "360px",
                        overflowY: "auto",
                        border: "1px solid #e5e7eb",
                        borderRadius: "18px",
                        boxShadow: "0 18px 45px rgba(15,23,42,0.14)",
                        zIndex: 2000,
                      }}
                    >
                      <div className="d-flex align-items-center justify-content-between px-2 py-2">
                        <span
                          className="fw-bold"
                          style={{
                            fontSize: "12px",
                            color: "#334155",
                          }}
                        >
                          SEARCH RESULTS
                        </span>

                        <span
                          className="rounded-pill px-2 py-1"
                          style={{
                            fontSize: "10px",
                            background: "#eef2ff",
                            color: "#4f46e5",
                            fontWeight: "700",
                          }}
                        >
                          {filteredItems.length} found
                        </span>
                      </div>

                      <div
                        className="mb-2"
                        style={{
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      ></div>

                      {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                          <button
                            type="button"
                            key={item.path}
                            className="w-100 d-flex align-items-center gap-3 text-start border-0 mb-1"
                            onClick={() => handleSearch(item)}
                            style={{
                              padding: "11px 10px",
                              borderRadius: "12px",
                              background: "transparent",
                              transition: "background 0.15s ease",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "#f5f7ff";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "transparent";
                            }}
                          >
                            <span
                              className="d-flex align-items-center justify-content-center flex-shrink-0"
                              style={{
                                width: "42px",
                                height: "42px",
                                borderRadius: "13px",
                                background: "#eef2ff",
                                color: "#4f46e5",
                                fontSize: "16px",
                              }}
                            >
                              <i className={`fa-solid ${item.icon}`}></i>
                            </span>

                            <span
                              className="flex-grow-1"
                              style={{ minWidth: 0 }}
                            >
                              <span
                                className="d-block fw-semibold text-truncate"
                                style={{
                                  fontSize: "13px",
                                  color: "#1e293b",
                                }}
                              >
                                {item.name}
                              </span>

                              <span
                                className="d-block text-truncate mt-1"
                                style={{
                                  fontSize: "11px",
                                  color: "#64748b",
                                }}
                              >
                                {item.description}
                              </span>
                            </span>

                            <i
                              className="fa-solid fa-arrow-up-right-from-square flex-shrink-0"
                              style={{
                                fontSize: "11px",
                                color: "#94a3b8",
                              }}
                            ></i>
                          </button>
                        ))
                      ) : (
                        <div className="text-center py-4 px-3">
                          <div
                            className="d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3"
                            style={{
                              width: "55px",
                              height: "55px",
                              background: "#f1f5f9",
                              color: "#64748b",
                              fontSize: "20px",
                            }}
                          >
                            <i className="fa-solid fa-magnifying-glass"></i>
                          </div>

                          <h6
                            className="fw-bold mb-1"
                            style={{ color: "#1e293b" }}
                          >
                            No results found
                          </h6>

                          <p className="text-secondary small mb-0">
                            Try searching with another keyword.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ACCOUNT BUTTON + PROFILE POPUP */}

                <div className="position-relative d-flex justify-content-end flex-shrink-0">
                  <button
                    type="button"
                    onClick={handleAccountClick}
                    className="d-flex align-items-center justify-content-center text-decoration-none"
                    aria-label={user ? "Open profile" : "Login"}
                    title={user ? "My Profile" : "Login"}
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "#F3F4F6",
                      border: "1px solid #E5E7EB",
                      color: "#4B5563",
                      flexShrink: 0,
                    }}
                  >
                    <i
                      className={`fa-regular ${
                        user ? "fa-circle-user" : "fa-user"
                      }`}
                      style={{ fontSize: "17px" }}
                    ></i>
                  </button>

                  {user && showProfile && (
                    <div
                      className="position-absolute bg-white rounded-4 shadow-lg p-3"
                      style={{
                        top: "calc(100% + 10px)",
                        right: 0,
                        width: "260px",
                        border: "1px solid #E5E7EB",
                        zIndex: 1200,
                      }}
                    >
                      <div className="d-flex align-items-center gap-3 mb-3">
                        <div
                          className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                          style={{
                            width: "52px",
                            height: "52px",
                            background: "#EEF2FF",
                            color: "#4F46E5",
                            border: "1px solid #C7D2FE",
                            fontSize: "23px",
                          }}
                        >
                          <i className="fa-solid fa-user"></i>
                        </div>

                        <div style={{ minWidth: 0 }}>
                          <div
                            className="fw-bold text-dark text-break"
                            style={{ fontSize: "15px" }}
                          >
                            {fullName || "Nexora User"}
                          </div>

                          <div
                            className="text-secondary"
                            style={{ fontSize: "12px" }}
                          >
                            My Profile
                          </div>
                        </div>
                      </div>

                      <div
                        className="border-top pt-3"
                        style={{ borderColor: "#E5E7EB" }}
                      >
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="btn w-100 rounded-3 text-start"
                          style={{
                            background: "#FEF2F2",
                            color: "#DC2626",
                            fontSize: "13px",
                            fontWeight: "600",
                          }}
                        >
                          <i className="fa-solid fa-right-from-bracket me-2"></i>
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
