
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Admin() {
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState(null);
  const [vehicles, setVehicles] = useState(null);
  const [products, setProducts] = useState(null);
  const [recipes, setRecipes] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const savedUser = localStorage.getItem("signupUser");

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        setUser(null);
      }
    }

    fetch("https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata")
      .then((res) => {
        if (!res.ok) throw new Error("Students API error");
        return res.json();
      })
      .then((data) => setStudents(data.length))
      .catch(() => setErrors((prev) => ({ ...prev, students: true })));

    fetch("https://6aabc293ea0e22daa6dc9561.mockapi.io/VehicleRental")
      .then((res) => {
        if (!res.ok) throw new Error("Vehicles API error");
        return res.json();
      })
      .then((data) => setVehicles(data.length))
      .catch(() => setErrors((prev) => ({ ...prev, vehicles: true })));

    fetch("https://dummyjson.com/products?limit=0")
      .then((res) => {
        if (!res.ok) throw new Error("Products API error");
        return res.json();
      })
      .then((data) => setProducts(data.total))
      .catch(() => setErrors((prev) => ({ ...prev, products: true })));

    fetch("https://dummyjson.com/recipes?limit=0")
      .then((res) => {
        if (!res.ok) throw new Error("Recipes API error");
        return res.json();
      })
      .then((data) => setRecipes(data.total))
      .catch(() => setErrors((prev) => ({ ...prev, recipes: true })));
  }, []);

  if (!user) {
    return (
      <div className="container py-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-7 col-lg-5">
            <div className="card border-0 shadow rounded-4 text-center p-4">
              <div className="card-body">
                <i className="fa-solid fa-user-lock text-primary display-3 mb-3"></i>
                <h3 className="fw-bold">Account Required</h3>
                <p className="text-secondary">
                  Please create your Nexora account to access the dashboard.
                </p>
                <Link to="/Signup" className="btn btn-primary rounded-pill px-4">
                  Create Account
                </Link>
                <Link to="/" className="btn btn-outline-secondary rounded-pill px-4 ms-2">
                  Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Students",
      count: students,
      error: errors.students,
      icon: "fa-user-graduate",
      color: "primary",
      link: "/Crud",
    },
    {
      title: "Vehicles",
      count: vehicles,
      error: errors.vehicles,
      icon: "fa-car",
      color: "success",
      link: "/Vehicle",
    },
    {
      title: "Electronics",
      count: products,
      error: errors.products,
      icon: "fa-laptop",
      color: "warning",
      link: "/Electronics",
    },
    {
      title: "Food Recipes",
      count: recipes,
      error: errors.recipes,
      icon: "fa-utensils",
      color: "danger",
      link: "/Food",
    },
  ];

  const allLoaded = stats.every(
    (item) => item.count !== null && item.count !== undefined
  );

  const totalRecords = allLoaded
    ? stats.reduce((sum, item) => sum + item.count, 0)
    : null;

  const chartMax = Math.max(
    1,
    ...stats.map((item) => item.count || 0)
  );

  return (
    <div className="container py-5 mt-5">
      {/* DASHBOARD HEADER */}

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-2">
            NEXORA ANALYTICS
          </span>

          <h1 className="fw-bold mb-2">
            Welcome, {user.firstName || "User"}!
          </h1>

          <p className="text-secondary mb-0">
            Website statistics and API data overview.
          </p>
        </div>

        <Link to="/" className="btn btn-outline-primary rounded-pill px-4">
          <i className="fa-solid fa-house me-2"></i>
          Back to Home
        </Link>
      </div>

      {/* TOTAL RECORDS */}

      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center g-3">
            <div className="col-12 col-md-8">
              <p className="text-secondary mb-1">TOTAL RECORDS</p>

              <h2 className="fw-bold mb-2">
                {totalRecords !== null ? (
                  totalRecords.toLocaleString()
                ) : (
                  <span className="spinner-border spinner-border-sm text-primary"></span>
                )}
              </h2>

              <p className="text-secondary mb-0">
                Combined count from the four connected APIs.
              </p>
            </div>

            <div className="col-12 col-md-4 text-md-end">
              <i className="fa-solid fa-chart-column display-3 text-primary"></i>
            </div>
          </div>
        </div>
      </div>

      {/* STATISTICS CARDS */}

      <div className="row g-4 mb-5">
        {stats.map((item) => (
          <div className="col-12 col-sm-6 col-xl-3" key={item.title}>
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className={`text-${item.color} fs-2`}>
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>
                  <span className="badge bg-light text-secondary">API</span>
                </div>

                <p className="text-secondary mb-1">{item.title}</p>

                <h2 className="fw-bold mb-3">
                  {item.count !== null ? (
                    item.count
                  ) : item.error ? (
                    <span className="text-danger fs-6">Load failed</span>
                  ) : (
                    <span className="spinner-border spinner-border-sm text-primary"></span>
                  )}
                </h2>

                <Link to={item.link} className={`btn btn-outline-${item.color} rounded-pill w-100`}>
                  Open Section
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BAR CHART */}

      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body p-4 p-md-5">
          <div className="mb-4">
            <span className="badge bg-primary-subtle text-primary mb-2">
              VISUAL ANALYTICS
            </span>

            <h3 className="fw-bold mb-1">Records Comparison</h3>

            <p className="text-secondary mb-0">
              Compare the total records returned by each API.
            </p>
          </div>

          {stats.some((item) => item.error) && (
            <div className="alert alert-warning">
              Some APIs failed to load. The chart may be incomplete.
            </div>
          )}

          <div className="d-flex flex-column gap-4">
            {stats.map((item) => (
              <div key={item.title}>
                <div className="d-flex justify-content-between align-items-center mb-2 gap-2">
                  <span className="fw-semibold">
                    <i className={`fa-solid ${item.icon} text-${item.color} me-2`}></i>
                    {item.title}
                  </span>

                  <span className="fw-bold">
                    {item.count !== null ? item.count : item.error ? "Error" : "Loading..."}
                  </span>
                </div>

                <div
                  className="progress"
                  role="progressbar"
                  aria-label={`${item.title} record comparison`}
                  aria-valuenow={item.count || 0}
                  aria-valuemin="0"
                  aria-valuemax={chartMax}
                  style={{ height: "18px" }}
                >
                  <div
                    className={`progress-bar bg-${item.color}`}
                    style={{
                      width: `${item.count !== null ? (item.count / chartMax) * 100 : 0}%`,
                      transition: "width 0.5s ease",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <p className="small text-secondary mt-4 mb-0">
            Bar lengths are relative to the largest successfully loaded count.
          </p>
        </div>
      </div>

      {/* PERCENTAGE BREAKDOWN */}

      <div className="card border-0 shadow-sm rounded-4 mb-5">
        <div className="card-body p-4 p-md-5">
          <h3 className="fw-bold mb-1">Records Distribution</h3>

          <p className="text-secondary mb-4">
            Percentage share of each category out of the combined total.
          </p>

          {!allLoaded || totalRecords === 0 ? (
            <div className="alert alert-light border mb-0">
              {stats.some((item) => item.error)
                ? "Some API data is unavailable, so the distribution cannot be calculated accurately."
                : "Waiting for all API data to load..."}
            </div>
          ) : (
            stats.map((item) => {
              const percentage =
                totalRecords > 0
                  ? (item.count / totalRecords) * 100
                  : 0;

              return (
                <div key={item.title} className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-semibold">{item.title}</span>
                    <span className="text-secondary">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>

                  <div className="progress" style={{ height: "12px" }}>
                    <div
                      className={`progress-bar bg-${item.color}`}
                      role="progressbar"
                      style={{ width: `${percentage}%` }}
                      aria-valuenow={percentage}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* QUICK ACCESS */}

      <h3 className="fw-bold mb-1">Quick Access</h3>

      <p className="text-secondary mb-4">
        Open your website sections directly.
      </p>

      <div className="row g-3">
        {stats.map((item) => (
          <div className="col-12 col-sm-6 col-lg-3" key={item.title}>
            <Link
              to={item.link}
              className="card border-0 shadow-sm rounded-4 h-100 text-decoration-none"
            >
              <div className="card-body p-4">
                <i className={`fa-solid ${item.icon} fs-2 text-${item.color} mb-3`}></i>
                <h5 className="fw-bold text-dark">{item.title}</h5>
                <span className="text-secondary small">
                  Open section <i className="fa-solid fa-arrow-right ms-1"></i>
                </span>
              </div>
            </Link>
          </div>
        ))}

        <div className="col-12 col-sm-6 col-lg-3">
          <Link
            to="/Products"
            className="card border-0 shadow-sm rounded-4 h-100 text-decoration-none"
          >
            <div className="card-body p-4">
              <i className="fa-solid fa-bag-shopping fs-2 text-info mb-3"></i>
              <h5 className="fw-bold text-dark">Shop Products</h5>
              <span className="text-secondary small">
                Explore products <i className="fa-solid fa-arrow-right ms-1"></i>
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* INFO */}

      <div className="alert alert-light border rounded-4 mt-5 mb-0">
        <i className="fa-solid fa-circle-info text-primary me-2"></i>
        These charts use the current API counts. They are not visitor analytics
        and do not represent unique website visitors.
      </div>
    </div>
  );
}

export default Admin;
