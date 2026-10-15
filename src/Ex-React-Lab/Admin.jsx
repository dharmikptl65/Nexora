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

    const fetchCount = async (url, key, setter, countKey) => {
      try {
        const res = await fetch(url);

        if (!res.ok) throw new Error("API error");

        const data = await res.json();

        setter(countKey ? data[countKey] : data.length);
      } catch {
        setErrors((prev) => ({ ...prev, [key]: true }));
      }
    };

    fetchCount(
      "https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata",
      "students",
      setStudents
    );

    fetchCount(
      "https://6aabc293ea0e22daa6dc9561.mockapi.io/VehicleRental",
      "vehicles",
      setVehicles
    );

    fetchCount(
      "https://dummyjson.com/products?limit=0",
      "products",
      setProducts,
      "total"
    );

    fetchCount(
      "https://dummyjson.com/recipes?limit=0",
      "recipes",
      setRecipes,
      "total"
    );
  }, []);

  const stats = [
    {
      title: "Students",
      count: students,
      error: errors.students,
      icon: "fa-user-graduate",
      color: "#6366f1",
      soft: "#eef2ff",
      link: "/Crud",
      description: "Student records",
    },
    {
      title: "Vehicles",
      count: vehicles,
      error: errors.vehicles,
      icon: "fa-car-side",
      color: "#059669",
      soft: "#d1fae5",
      link: "/Vehicle",
      description: "Rental listings",
    },
    {
      title: "Electronics",
      count: products,
      error: errors.products,
      icon: "fa-laptop",
      color: "#d97706",
      soft: "#fef3c7",
      link: "/Electronics",
      description: "Product catalogue",
    },
    {
      title: "Food Recipes",
      count: recipes,
      error: errors.recipes,
      icon: "fa-utensils",
      color: "#e11d48",
      soft: "#ffe4e6",
      link: "/Food",
      description: "Recipes available",
    },
  ];

  const allLoaded = stats.every(
    (item) => item.count !== null && item.count !== undefined
  );

  const totalRecords = allLoaded
    ? stats.reduce((sum, item) => sum + item.count, 0)
    : null;

  const chartMax = Math.max(1, ...stats.map((item) => item.count || 0));

  if (!user) {
    return (
      <div className="container py-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-7 col-lg-5">
            <div
              className="card border-0 rounded-4 text-center p-4"
              style={{
                boxShadow: "0 20px 60px rgba(15,23,42,0.10)",
              }}
            >
              <div className="card-body">
                <div
                  className="rounded-4 d-inline-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: "85px",
                    height: "85px",
                    background: "#eef2ff",
                    color: "#4f46e5",
                  }}
                >
                  <i className="fa-solid fa-user-lock fs-1"></i>
                </div>

                <h3 className="fw-bold">Account Required</h3>

                <p className="text-secondary mb-4">
                  Create your Nexora account to access your dashboard and
                  explore the available data.
                </p>

                <Link
                  to="/Signup"
                  className="btn text-white rounded-pill px-4 py-2 me-2"
                  style={{
                    background: "linear-gradient(135deg,#4f46e5,#7c3aed)",
                  }}
                >
                  Create Account
                </Link>

                <Link
                  to="/"
                  className="btn btn-outline-secondary rounded-pill px-4 py-2"
                >
                  Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const firstName = user.firstName || "User";

  const cardStyle = {
    border: "1px solid #edf0f7",
    borderRadius: "22px",
    background: "#ffffff",
    boxShadow: "0 8px 30px rgba(15,23,42,0.045)",
  };

  return (
    <div
      className="container-fluid px-3 px-md-4 px-lg-5 py-4 py-md-5"
      style={{
        marginTop: "65px",
        maxWidth: "1600px",
        color: "#172033",
      }}
    >
      {/* TOP HEADER */}

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <div
            className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-3"
            style={{
              background: "#eef2ff",
              color: "#4f46e5",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "1.2px",
            }}
          >
            <i className="fa-solid fa-chart-pie"></i>
            NEXORA ANALYTICS
          </div>

          <h1
            className="fw-bold mb-2"
            style={{
              fontSize: "clamp(27px, 3vw, 38px)",
              letterSpacing: "-1px",
            }}
          >
            Welcome back, {firstName}
            <span style={{ color: "#6366f1" }}>.</span>
          </h1>

          <p className="text-secondary mb-0">
            Monitor your connected data and manage your website in one place.
          </p>
        </div>

        <Link
          to="/"
          className="btn rounded-pill px-4 py-2 align-self-start align-self-md-center"
          style={{
            border: "1px solid #e2e8f0",
            background: "#ffffff",
            color: "#334155",
            fontWeight: "600",
          }}
        >
          <i className="fa-solid fa-arrow-left me-2"></i>
          Back to Home
        </Link>
      </div>

      {/* HERO / OVERVIEW */}

      <div
        className="rounded-4 text-white p-4 p-md-5 mb-4 overflow-hidden position-relative"
        style={{
          background:
            "radial-gradient(circle at 90% 15%, rgba(139,92,246,0.45), transparent 32%), linear-gradient(120deg,#0b1228 0%,#172554 55%,#3730a3 100%)",
          boxShadow: "0 18px 45px rgba(49,46,129,0.18)",
        }}
      >
        <div className="row align-items-center g-4 position-relative">
          <div className="col-12 col-lg-8">
            <span
              className="d-inline-block rounded-pill px-3 py-2 mb-3"
              style={{
                background: "rgba(255,255,255,0.10)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "#c7d2fe",
                fontSize: "11px",
                letterSpacing: "1.3px",
                fontWeight: "700",
              }}
            >
              YOUR DASHBOARD OVERVIEW
            </span>

            <h2
              className="fw-bold mb-3"
              style={{
                fontSize: "clamp(25px, 3.2vw, 37px)",
                lineHeight: "1.25",
              }}
            >
              All your data.
              <br />
              <span style={{ color: "#a5b4fc" }}>One clear picture.</span>
            </h2>

            <p
              className="mb-0"
              style={{
                color: "#cbd5e1",
                lineHeight: "1.8",
                maxWidth: "580px",
              }}
            >
              Track records across students, vehicle rentals, electronics and
              recipes. Your dashboard updates its counts from the connected APIs.
            </p>
          </div>

          <div className="col-12 col-lg-4">
            <div
              className="rounded-4 p-4"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                backdropFilter: "blur(10px)",
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span style={{ color: "#cbd5e1", fontSize: "13px" }}>
                  TOTAL RECORDS
                </span>

                <i
                  className="fa-solid fa-database"
                  style={{ color: "#a5b4fc" }}
                ></i>
              </div>

              <h2 className="fw-bold mb-2" style={{ fontSize: "42px" }}>
                {totalRecords !== null ? (
                  totalRecords.toLocaleString()
                ) : (
                  <span className="spinner-border spinner-border-sm"></span>
                )}
              </h2>

              <p className="mb-3" style={{ color: "#cbd5e1", fontSize: "13px" }}>
                Combined records across four APIs
              </p>

              <div
                className="rounded-pill overflow-hidden"
                style={{ height: "6px", background: "rgba(255,255,255,0.15)" }}
              >
                <div
                  className="rounded-pill"
                  style={{
                    height: "100%",
                    width: allLoaded ? "100%" : "35%",
                    background: "linear-gradient(90deg,#818cf8,#c4b5fd)",
                    transition: "width 0.5s ease",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION TITLE */}

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-2 mb-3">
        <div>
          <h4 className="fw-bold mb-1">Data Overview</h4>
          <p className="text-secondary mb-0" style={{ fontSize: "14px" }}>
            Current record counts from your connected services.
          </p>
        </div>

        <span
          className="small fw-semibold"
          style={{ color: allLoaded ? "#059669" : "#64748b" }}
        >
          <i
            className={`fa-solid ${
              allLoaded ? "fa-circle-check" : "fa-arrows-rotate"
            } me-2`}
          ></i>
          {allLoaded ? "All data loaded" : "Loading API data"}
        </span>
      </div>

      {/* STAT CARDS */}

      <div className="row g-3 g-xl-4 mb-5">
        {stats.map((item) => (
          <div className="col-12 col-sm-6 col-xl-3" key={item.title}>
            <div
              className="h-100 p-4"
              style={{
                ...cardStyle,
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
            >
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div
                  className="rounded-4 d-flex align-items-center justify-content-center"
                  style={{
                    width: "55px",
                    height: "55px",
                    background: item.soft,
                    color: item.color,
                    fontSize: "23px",
                  }}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>

                <span
                  className="rounded-pill px-3 py-1"
                  style={{
                    background: "#f8fafc",
                    color: "#64748b",
                    fontSize: "11px",
                    fontWeight: "700",
                  }}
                >
                  API DATA
                </span>
              </div>

              <p className="text-secondary mb-1" style={{ fontSize: "14px" }}>
                {item.title}
              </p>

              <h2
                className="fw-bold mb-1"
                style={{ fontSize: "32px", letterSpacing: "-1px" }}
              >
                {item.count !== null ? (
                  item.count !== undefined ? (
                    item.count.toLocaleString()
                  ) : (
                    <span className="spinner-border spinner-border-sm text-primary"></span>
                  )
                ) : item.error ? (
                  <span className="text-danger" style={{ fontSize: "15px" }}>
                    Load failed
                  </span>
                ) : (
                  <span className="spinner-border spinner-border-sm text-primary"></span>
                )}
              </h2>

              <p
                className="text-secondary mb-4"
                style={{ fontSize: "12px" }}
              >
                {item.description}
              </p>

              <Link
                to={item.link}
                className="text-decoration-none d-flex justify-content-between align-items-center fw-semibold"
                style={{ color: item.color, fontSize: "13px" }}
              >
                View details
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* RECORD COMPARISON */}

      <div className="row g-4 mb-4">
        <div className="col-12 col-xl-7">
          <div className="h-100 p-4 p-md-5" style={cardStyle}>
            <div className="d-flex align-items-start gap-3 mb-4">
              <div
                className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "46px",
                  height: "46px",
                  background: "#eef2ff",
                  color: "#4f46e5",
                }}
              >
                <i className="fa-solid fa-chart-bar fs-5"></i>
              </div>

              <div>
                <h4 className="fw-bold mb-1">Records Comparison</h4>
                <p className="text-secondary small mb-0">
                  Compare the number of records in each category.
                </p>
              </div>
            </div>

            {stats.some((item) => item.error) && (
              <div className="alert alert-warning small">
                Some APIs failed to load. The comparison may be incomplete.
              </div>
            )}

            <div className="d-flex flex-column gap-4">
              {stats.map((item) => {
                const loaded =
                  item.count !== null && item.count !== undefined;

                const percentage = loaded
                  ? (item.count / chartMax) * 100
                  : 0;

                return (
                  <div key={item.title}>
                    <div className="d-flex justify-content-between align-items-center mb-2 gap-2">
                      <span
                        className="fw-semibold"
                        style={{ fontSize: "13px" }}
                      >
                        <i
                          className={`fa-solid ${item.icon} me-2`}
                          style={{ color: item.color }}
                        ></i>
                        {item.title}
                      </span>

                      <span
                        className="fw-bold"
                        style={{ fontSize: "13px", color: item.color }}
                      >
                        {loaded
                          ? item.count.toLocaleString()
                          : item.error
                          ? "Error"
                          : "Loading..."}
                      </span>
                    </div>

                    <div
                      className="rounded-pill overflow-hidden"
                      role="progressbar"
                      aria-label={`${item.title} record comparison`}
                      aria-valuenow={loaded ? item.count : 0}
                      aria-valuemin="0"
                      aria-valuemax={chartMax}
                      style={{
                        height: "12px",
                        background: "#f1f5f9",
                      }}
                    >
                      <div
                        className="rounded-pill"
                        style={{
                          width: `${percentage}%`,
                          height: "100%",
                          background: `linear-gradient(90deg, ${item.color}, ${item.color}bb)`,
                          transition: "width 0.6s ease",
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-secondary mt-4 mb-0" style={{ fontSize: "12px" }}>
              Bar lengths are relative to the largest loaded record count.
            </p>
          </div>
        </div>

        {/* DISTRIBUTION */}

        <div className="col-12 col-xl-5">
          <div className="h-100 p-4 p-md-5" style={cardStyle}>
            <div className="d-flex align-items-start gap-3 mb-4">
              <div
                className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                style={{
                  width: "46px",
                  height: "46px",
                  background: "#f5f3ff",
                  color: "#7c3aed",
                }}
              >
                <i className="fa-solid fa-chart-pie fs-5"></i>
              </div>

              <div>
                <h4 className="fw-bold mb-1">Records Distribution</h4>
                <p className="text-secondary small mb-0">
                  Each category's share of the total.
                </p>
              </div>
            </div>

            {!allLoaded || totalRecords === 0 ? (
              <div
                className="rounded-4 p-3"
                style={{
                  background: "#f8fafc",
                  color: "#64748b",
                  fontSize: "13px",
                }}
              >
                {stats.some((item) => item.error)
                  ? "Some API data is unavailable, so distribution cannot be calculated accurately."
                  : "Waiting for all API data to load..."}
              </div>
            ) : (
              <>
                <div
                  className="rounded-4 p-3 mb-4"
                  style={{ background: "#f8fafc" }}
                >
                  <p className="text-secondary small mb-1">Combined records</p>
                  <h3 className="fw-bold mb-0">
                    {totalRecords.toLocaleString()}
                  </h3>
                </div>

                {stats.map((item) => {
                  const percentage =
                    totalRecords > 0
                      ? (item.count / totalRecords) * 100
                      : 0;

                  return (
                    <div className="mb-4" key={item.title}>
                      <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
                        <span
                          className="d-flex align-items-center gap-2"
                          style={{ fontSize: "13px", fontWeight: "600" }}
                        >
                          <span
                            className="rounded-circle"
                            style={{
                              width: "9px",
                              height: "9px",
                              background: item.color,
                              display: "inline-block",
                            }}
                          ></span>
                          {item.title}
                        </span>

                        <span
                          className="fw-bold"
                          style={{ fontSize: "13px" }}
                        >
                          {percentage.toFixed(1)}%
                        </span>
                      </div>

                      <div
                        className="rounded-pill overflow-hidden"
                        style={{ height: "8px", background: "#f1f5f9" }}
                      >
                        <div
                          className="rounded-pill"
                          style={{
                            width: `${percentage}%`,
                            height: "100%",
                            background: item.color,
                            transition: "width 0.6s ease",
                          }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
      </div>

      {/* QUICK ACCESS */}

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-2 mb-3 mt-5">
        <div>
          <h4 className="fw-bold mb-1">Quick Access</h4>
          <p className="text-secondary mb-0 small">
            Jump straight to any section of Nexora.
          </p>
        </div>

        <span className="text-secondary small">
          {stats.length + 1} available sections
        </span>
      </div>

      <div className="row g-3">
        {[
          ...stats,
          {
            title: "Shop Products",
            icon: "fa-bag-shopping",
            color: "#0891b2",
            soft: "#cffafe",
            link: "/Products",
            description: "Browse the shop",
          },
        ].map((item) => (
          <div className="col-12 col-sm-6 col-lg-4 col-xl" key={item.title}>
            <Link
              to={item.link}
              className="d-block h-100 text-decoration-none"
              style={{ color: "inherit" }}
            >
              <div
                className="h-100 p-4"
                style={{
                  ...cardStyle,
                  transition: "transform 0.2s ease",
                }}
              >
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center mb-3"
                  style={{
                    width: "46px",
                    height: "46px",
                    background: item.soft,
                    color: item.color,
                    fontSize: "20px",
                  }}
                >
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>

                <h6 className="fw-bold mb-2">{item.title}</h6>

                <p className="text-secondary small mb-3">
                  {item.description}
                </p>

                <span
                  className="small fw-semibold"
                  style={{ color: item.color }}
                >
                  Open section
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* FOOTER NOTE */}

      <div
        className="rounded-4 p-3 p-md-4 mt-5 d-flex align-items-start gap-3"
        style={{
          background: "#eef2ff",
          border: "1px solid #e0e7ff",
        }}
      >
        <i
          className="fa-solid fa-circle-info mt-1"
          style={{ color: "#4f46e5" }}
        ></i>

        <p className="mb-0" style={{ color: "#475569", fontSize: "13px" }}>
          Dashboard figures represent records returned by the connected APIs.
          They are not visitor analytics or unique website visitor counts.
        </p>
      </div>
    </div>
  );
}

export default Admin;
