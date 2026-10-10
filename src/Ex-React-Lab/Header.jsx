
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const user = localStorage.getItem("signupUser");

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
      location.pathname.startsWith(path + "/") ||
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
    navigate("/", { replace: true });
  };

  return (
    <nav
      className="navbar navbar-expand-lg sticky-top"
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: "1px solid #E5E7EB",
        boxShadow: "0 5px 25px rgba(15,23,42,0.05)",
        zIndex: 1000,
      }}
    >
      <div className="container-fluid px-3 px-md-4 px-lg-5">
        {/* BRAND */}

        <Link
          className="navbar-brand d-flex align-items-center gap-2 fw-bold"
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
            style={{ gap: "4px" }}
          >
            {/* DISCOVER */}

            <li className="nav-item">
              <Link
                className={`nav-link px-3 fw-semibold ${
                  isActive("/") ? "active text-primary" : ""
                }`}
                to="/"
                style={{
                  color: isActive("/") ? undefined : "#374151",
                  fontSize: "14px",
                }}
              >
                <i className="fa-solid fa-compass me-2"></i>
                Discover
              </Link>
            </li>

            {/* COMMUNITY */}

            <li className="nav-item">
              <Link
                className={`nav-link px-3 fw-semibold ${
                  isActive("/Community") ? "active text-primary" : ""
                }`}
                to="/Community"
                style={{
                  color: isActive("/Community") ? undefined : "#374151",
                  fontSize: "14px",
                }}
              >
                <i className="fa-solid fa-users me-2"></i>
                Community
              </Link>
            </li>

            {/* MANAGE DATA */}

            <li className="nav-item dropdown">
              <button
                className={`nav-link dropdown-toggle px-3 fw-semibold border-0 ${
                  isManageDataActive
                    ? "active text-primary bg-primary-subtle rounded-3"
                    : "bg-transparent"
                }`}
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                style={{
                  color: isManageDataActive ? undefined : "#374151",
                  fontSize: "14px",
                }}
              >
                <i className="fa-solid fa-folder-open me-2"></i>
                Manage Data
              </button>

              <ul className="dropdown-menu border-0 shadow-lg mt-2 p-2 rounded-4">
                <li>
                  <h6 className="dropdown-header px-3">
                    DATA MANAGEMENT
                  </h6>
                </li>

                <li>
                  <Link
                    className="dropdown-item rounded-2 py-2"
                    to="/Crud"
                  >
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
                  <Link
                    className="dropdown-item rounded-2 py-2"
                    to="/Food"
                  >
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
                className={`nav-link px-3 fw-semibold ${
                  isActive("/Admin") ? "active text-primary" : ""
                }`}
                style={{
                  color: isActive("/Admin") ? undefined : "#374151",
                  fontSize: "14px",
                }}
              >
                <i className="fa-solid fa-chart-line me-2"></i>
                Admin Dashboard
              </Link>
            </li>

            {/* RIGHT SIDE */}

            <li className="nav-item ms-lg-auto mt-3 mt-lg-0 w-100">
              <div className="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3">
                {/* SEARCH */}

                <div className="position-relative w-100">
                  <form
                    className="d-flex align-items-center border rounded-pill px-3 py-2 bg-white w-100"
                    role="search"
                    onSubmit={(e) => {
                      e.preventDefault();

                      if (filteredItems.length > 0 && search.trim()) {
                        handleSearch(filteredItems[0]);
                      }
                    }}
                  >
                    <i className="fa-solid fa-magnifying-glass text-secondary me-2"></i>

                    <input
                      type="search"
                      className="form-control form-control-sm border-0 shadow-none p-0"
                      placeholder="Search Nexora..."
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
                      }}
                    />

                    {search && (
                      <button
                        type="button"
                        className="btn btn-sm p-0 border-0 text-secondary ms-2"
                        aria-label="Clear search"
                        onClick={() => {
                          setSearch("");
                          setShowSearch(false);
                        }}
                      >
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    )}
                  </form>

                  {/* SEARCH RESULTS */}

                  {showSearch && search.trim() && (
                    <div
                      className="position-absolute top-100 start-0 mt-2 bg-white border rounded-4 shadow-lg p-2"
                      style={{
                        width: "min(320px, 100%)",
                        maxHeight: "320px",
                        overflowY: "auto",
                        zIndex: 1100,
                      }}
                    >
                      <div className="small text-secondary px-2 py-2">
                        Search results
                      </div>

                      {filteredItems.length > 0 ? (
                        filteredItems.map((item) => (
                          <button
                            type="button"
                            key={item.path}
                            className="btn btn-light w-100 text-start d-flex align-items-center gap-3 rounded-3 p-3 mb-1"
                            onClick={() => handleSearch(item)}
                          >
                            <span
                              className="d-flex align-items-center justify-content-center rounded-3 bg-primary-subtle text-primary flex-shrink-0"
                              style={{
                                width: "40px",
                                height: "40px",
                              }}
                            >
                              <i className={`fa-solid ${item.icon}`}></i>
                            </span>

                            <span className="text-start">
                              <span className="d-block fw-semibold text-dark">
                                {item.name}
                              </span>
                              <span className="d-block small text-secondary">
                                {item.description}
                              </span>
                            </span>
                          </button>
                        ))
                      ) : (
                        <div className="text-center py-4">
                          <i className="fa-solid fa-magnifying-glass fs-3 text-secondary mb-2"></i>
                          <p className="fw-semibold mb-1">
                            No results found
                          </p>
                          <p className="small text-secondary mb-0">
                            Try another keyword.
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ACCOUNT + LOGOUT */}

                <div className="d-flex flex-row align-items-center gap-2 flex-shrink-0">
                  <Link
                    className="d-flex align-items-center justify-content-center text-decoration-none"
                    to={user ? "/Admin" : "/Signup"}
                    aria-label={user ? "User Account" : "Sign Up"}
                    title={user ? "User Account" : "Sign Up"}
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "50%",
                      background: "#F3F4F6",
                      border: "1px solid #E5E7EB",
                      color: "#4B5563",
                      flexShrink: 0,
                    }}
                  >
                    <i className="fa-regular fa-user"></i>
                  </Link>

                  {user && (
                    <button
                      className="btn rounded-pill px-3 text-nowrap"
                      type="button"
                      onClick={handleLogout}
                      style={{
                        background: "#111827",
                        color: "#FFFFFF",
                        border: "none",
                        fontSize: "13px",
                        fontWeight: "600",
                      }}
                    >
                      <i className="fa-solid fa-right-from-bracket me-2"></i>
                      Logout
                    </button>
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
