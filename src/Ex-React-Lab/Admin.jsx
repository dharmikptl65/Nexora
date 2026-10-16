import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Admin() {
  const [user] = useState(() => {
    const savedUser = localStorage.getItem("signupUser");
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch {
        return null;
      }
    }
    return null;
  });
  const [students, setStudents] = useState(null);
  const [vehicles, setVehicles] = useState(null);
  const [products, setProducts] = useState(null);
  const [recipes, setRecipes] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {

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
      color: "#4f46e5",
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
      soft: "#e8f8f1",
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
      color: "#ea580c",
      soft: "#fff4e8",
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
      <div className="py-5" style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
        <div className="app-container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-7 col-lg-5">
              <div
                className="gyg-card text-center p-4 p-md-5"
                style={{
                  boxShadow: "0 16px 40px rgba(26, 43, 73, 0.08)",
                }}
              >
                <div
                  className="rounded-circle d-inline-flex align-items-center justify-content-center mb-4"
                  style={{
                    width: "72px",
                    height: "72px",
                    background: "var(--gyg-coral-subtle, #fff1ed)",
                    color: "var(--gyg-coral, #ff5533)",
                    fontSize: "28px",
                  }}
                >
                  <i className="fa-solid fa-user-lock"></i>
                </div>

                <h3 style={{ fontWeight: 800, color: "var(--gyg-navy)", marginBottom: "8px" }}>
                  Account Required
                </h3>

                <p style={{ color: "var(--gyg-text-secondary)", marginBottom: "24px", fontSize: "14.5px" }}>
                  Create your Nexora account to access your dashboard and
                  explore the available data.
                </p>

                <div className="d-flex flex-column gap-2">
                  <Link to="/Signup" className="gyg-btn-primary w-100">
                    Create Account
                  </Link>

                  <Link to="/" className="gyg-btn-outline w-100">
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const firstName = user.firstName || "User";

  return (
    <div className="py-5" style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
      <div className="app-container">
        {/* Top Header */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <span className="gyg-pill gyg-pill-coral mb-2">
              <i className="fa-solid fa-chart-pie"></i>
              NEXORA ANALYTICS
            </span>

            <h1
              style={{
                fontSize: "clamp(26px, 3.2vw, 36px)",
                fontWeight: 800,
                color: "var(--gyg-navy)",
                letterSpacing: "-0.03em",
                margin: "4px 0",
              }}
            >
              Welcome back, {firstName}
              <span style={{ color: "var(--gyg-coral)" }}>.</span>
            </h1>

            <p style={{ color: "var(--gyg-text-secondary)", margin: 0, fontSize: "14.5px" }}>
              Monitor your connected data and manage your website in one place.
            </p>
          </div>

          <Link to="/" className="gyg-btn-outline align-self-start align-self-md-center">
            <i className="fa-solid fa-arrow-left"></i>
            Back to Home
          </Link>
        </div>

        {/* Hero / Overview Banner */}
        <div
          className="rounded-4 p-4 p-md-5 mb-5 position-relative overflow-hidden text-white"
          style={{
            background: "linear-gradient(135deg, #1a2b49 0%, #294472 100%)",
            boxShadow: "0 16px 40px rgba(26, 43, 73, 0.12)",
          }}
        >
          <div className="row align-items-center g-4 position-relative">
            <div className="col-12 col-lg-8">
              <span className="gyg-pill gyg-pill-coral mb-3" style={{ background: "rgba(255, 85, 51, 0.2)" }}>
                DASHBOARD OVERVIEW
              </span>

              <h2
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(26px, 3.4vw, 38px)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  marginBottom: "12px",
                }}
              >
                All your data.
                <br />
                <span style={{ color: "var(--gyg-coral)" }}>One clear picture.</span>
              </h2>

              <p
                style={{
                  color: "#c3cedd",
                  lineHeight: 1.7,
                  maxWidth: "580px",
                  margin: 0,
                  fontSize: "15px",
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
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span style={{ color: "#d0d9e5", fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em" }}>
                    TOTAL RECORDS
                  </span>
                  <i className="fa-solid fa-database" style={{ color: "var(--gyg-coral)" }}></i>
                </div>

                <div
                  style={{
                    fontSize: "38px",
                    fontWeight: 800,
                    color: "#ffffff",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                    marginBottom: "4px",
                  }}
                >
                  {totalRecords !== null ? (
                    totalRecords.toLocaleString()
                  ) : (
                    <span className="spinner-border spinner-border-sm"></span>
                  )}
                </div>

                <p style={{ color: "#a6b2c4", fontSize: "12.5px", marginBottom: "12px" }}>
                  Combined records across four APIs
                </p>

                <div
                  className="rounded-pill overflow-hidden"
                  style={{ height: "6px", background: "rgba(255, 255, 255, 0.18)" }}
                >
                  <div
                    className="rounded-pill"
                    style={{
                      height: "100%",
                      width: allLoaded ? "100%" : "35%",
                      background: "var(--gyg-coral, #ff5533)",
                      transition: "width 0.5s ease",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-2 mb-3">
          <div>
            <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)", marginBottom: "4px" }}>
              Data Overview
            </h4>
            <p style={{ color: "var(--gyg-text-secondary)", fontSize: "14px", margin: 0 }}>
              Current record counts from your connected services.
            </p>
          </div>

          <span
            className="small fw-semibold"
            style={{ color: allLoaded ? "var(--gyg-teal, #008234)" : "var(--gyg-text-secondary)" }}
          >
            <i
              className={`fa-solid ${
                allLoaded ? "fa-circle-check" : "fa-arrows-rotate fa-spin"
              } me-2`}
            ></i>
            {allLoaded ? "All data loaded" : "Loading API data"}
          </span>
        </div>

        {/* 4 Stat Cards */}
        <div className="row g-3 g-xl-4 mb-5">
          {stats.map((item) => (
            <div className="col-12 col-sm-6 col-xl-3" key={item.title}>
              <div className="gyg-card p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "50px",
                      height: "50px",
                      background: item.soft,
                      color: item.color,
                      fontSize: "20px",
                    }}
                  >
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>

                  <span className="gyg-pill gyg-pill-neutral py-0 px-2" style={{ fontSize: "10px" }}>
                    API DATA
                  </span>
                </div>

                <p style={{ color: "var(--gyg-text-secondary)", fontSize: "13.5px", margin: "0 0 4px", fontWeight: 600 }}>
                  {item.title}
                </p>

                <div
                  style={{
                    fontSize: "30px",
                    fontWeight: 800,
                    color: "var(--gyg-navy)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                    marginBottom: "4px",
                  }}
                >
                  {item.count !== null ? (
                    item.count !== undefined ? (
                      item.count.toLocaleString()
                    ) : (
                      <span className="spinner-border spinner-border-sm text-primary"></span>
                    )
                  ) : item.error ? (
                    <span className="text-danger" style={{ fontSize: "14px" }}>
                      Load failed
                    </span>
                  ) : (
                    <span className="spinner-border spinner-border-sm text-primary"></span>
                  )}
                </div>

                <p style={{ color: "var(--gyg-text-muted)", fontSize: "12px", marginBottom: "16px" }}>
                  {item.description}
                </p>

                <div className="mt-auto pt-2 border-top" style={{ borderColor: "var(--gyg-border-subtle)" }}>
                  <Link
                    to={item.link}
                    className="d-flex justify-content-between align-items-center fw-bold"
                    style={{ color: item.color, fontSize: "13px" }}
                  >
                    <span>View details</span>
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Record Comparison & Distribution */}
        <div className="row g-4 mb-5">
          <div className="col-12 col-xl-7">
            <div className="gyg-card p-4 p-md-5">
              <div className="d-flex align-items-start gap-3 mb-4">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "var(--gyg-coral-subtle)",
                    color: "var(--gyg-coral)",
                  }}
                >
                  <i className="fa-solid fa-chart-bar fs-5"></i>
                </div>

                <div>
                  <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)", margin: 0 }}>
                    Records Comparison
                  </h4>
                  <p style={{ color: "var(--gyg-text-secondary)", fontSize: "13.5px", margin: 0 }}>
                    Compare the number of records in each category.
                  </p>
                </div>
              </div>

              {stats.some((item) => item.error) && (
                <div className="alert alert-warning small rounded-3">
                  Some APIs failed to load. The comparison may be incomplete.
                </div>
              )}

              <div className="d-flex flex-column gap-4">
                {stats.map((item) => {
                  const loaded = item.count !== null && item.count !== undefined;
                  const percentage = loaded ? (item.count / chartMax) * 100 : 0;

                  return (
                    <div key={item.title}>
                      <div className="d-flex justify-content-between align-items-center mb-1 gap-2">
                        <span style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--gyg-navy)" }}>
                          <i className={`fa-solid ${item.icon} me-2`} style={{ color: item.color }}></i>
                          {item.title}
                        </span>

                        <span style={{ fontSize: "13.5px", fontWeight: 800, color: item.color }}>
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
                        style={{ height: "10px", background: "var(--gyg-surface-subtle, #f1f4f8)" }}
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
              </div>

              <p style={{ color: "var(--gyg-text-muted)", fontSize: "12px", marginTop: "24px", marginBottom: 0 }}>
                Bar lengths are relative to the largest loaded record count.
              </p>
            </div>
          </div>

          {/* Distribution */}
          <div className="col-12 col-xl-5">
            <div className="gyg-card p-4 p-md-5">
              <div className="d-flex align-items-start gap-3 mb-4">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "var(--gyg-blue-subtle, #edf5ff)",
                    color: "var(--gyg-blue, #0071eb)",
                  }}
                >
                  <i className="fa-solid fa-chart-pie fs-5"></i>
                </div>

                <div>
                  <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)", margin: 0 }}>
                    Records Distribution
                  </h4>
                  <p style={{ color: "var(--gyg-text-secondary)", fontSize: "13.5px", margin: 0 }}>
                    Each category's share of the total.
                  </p>
                </div>
              </div>

              {!allLoaded || totalRecords === 0 ? (
                <div
                  className="rounded-3 p-3"
                  style={{
                    background: "var(--gyg-surface-subtle, #f1f4f8)",
                    color: "var(--gyg-text-secondary)",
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
                    className="rounded-3 p-3 mb-4"
                    style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}
                  >
                    <span style={{ color: "var(--gyg-text-secondary)", fontSize: "12px", fontWeight: 600 }}>
                      Combined records
                    </span>
                    <h3 style={{ fontWeight: 800, color: "var(--gyg-navy)", margin: "2px 0 0" }}>
                      {totalRecords.toLocaleString()}
                    </h3>
                  </div>

                  {stats.map((item) => {
                    const percentage = totalRecords > 0 ? (item.count / totalRecords) * 100 : 0;

                    return (
                      <div className="mb-3" key={item.title}>
                        <div className="d-flex justify-content-between align-items-center gap-2 mb-1">
                          <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--gyg-navy)" }}>
                            <span
                              className="rounded-circle d-inline-block me-2"
                              style={{ width: "8px", height: "8px", background: item.color }}
                            ></span>
                            {item.title}
                          </span>

                          <span style={{ fontSize: "13px", fontWeight: 800, color: "var(--gyg-navy)" }}>
                            {percentage.toFixed(1)}%
                          </span>
                        </div>

                        <div
                          className="rounded-pill overflow-hidden"
                          style={{ height: "7px", background: "var(--gyg-surface-subtle, #f1f4f8)" }}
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

        {/* Quick Access */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-2 mb-3">
          <div>
            <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)", margin: 0 }}>
              Quick Access
            </h4>
            <p style={{ color: "var(--gyg-text-secondary)", fontSize: "14px", margin: 0 }}>
              Jump straight to any section of Nexora.
            </p>
          </div>

          <span style={{ color: "var(--gyg-text-muted)", fontSize: "13px" }}>
            {stats.length + 1} available sections
          </span>
        </div>

        <div className="row g-3 mb-5">
          {[
            ...stats,
            {
              title: "Shop Products",
              icon: "fa-bag-shopping",
              color: "#0284c7",
              soft: "#e8f5ff",
              link: "/Products",
              description: "Browse the shop",
            },
          ].map((item) => (
            <div className="col-12 col-sm-6 col-lg-4 col-xl" key={item.title}>
              <Link to={item.link} className="text-decoration-none d-block h-100">
                <div className="gyg-card p-4">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "46px",
                      height: "46px",
                      background: item.soft,
                      color: item.color,
                      fontSize: "19px",
                    }}
                  >
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>

                  <h6 style={{ fontWeight: 800, color: "var(--gyg-navy)", marginBottom: "4px" }}>
                    {item.title}
                  </h6>

                  <p style={{ color: "var(--gyg-text-secondary)", fontSize: "12.5px", marginBottom: "16px", flexGrow: 1 }}>
                    {item.description}
                  </p>

                  <span style={{ color: item.color, fontSize: "12.5px", fontWeight: 700 }}>
                    Open section <i className="fa-solid fa-arrow-right ms-1"></i>
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div
          className="rounded-4 p-3 p-md-4 d-flex align-items-start gap-3"
          style={{
            background: "#ffffff",
            border: "1px solid var(--gyg-border, #e2e5eb)",
          }}
        >
          <i className="fa-solid fa-circle-info mt-1" style={{ color: "var(--gyg-coral)" }}></i>
          <p style={{ color: "var(--gyg-text-secondary)", fontSize: "13px", margin: 0 }}>
            Dashboard figures represent records returned by the connected APIs.
            They are not visitor analytics or unique website visitor counts.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Admin;
