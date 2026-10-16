import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      style={{
        background: "var(--gyg-navy, #1a2b49)",
        color: "#ffffff",
        borderTop: "1px solid #233758",
        width: "100%",
        marginTop: "auto",
      }}
    >
      <style>{`
        .gyg-footer-link {
          color: #a6b2c4;
          font-size: 14px;
          text-decoration: none;
          transition: all 0.18s ease;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .gyg-footer-link:hover {
          color: #ffffff;
          transform: translateX(3px);
        }
        .gyg-footer-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 9999px;
          font-size: 11.5px;
          font-weight: 700;
          background: rgba(255, 255, 255, 0.08);
          color: #d2dbe8;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }
      `}</style>

      {/* Main Footer Container */}
      <div className="app-container py-5">
        <div className="row g-4 g-lg-5">
          {/* Brand & Mission */}
          <div className="col-12 col-lg-4">
            <Link
              to="/"
              className="text-decoration-none d-inline-flex align-items-center gap-2 mb-3"
            >
              <div
                className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                style={{
                  width: "40px",
                  height: "40px",
                  background: "var(--gyg-coral, #ff5533)",
                  boxShadow: "0 6px 16px rgba(255, 85, 51, 0.35)",
                }}
              >
                <i className="fa-solid fa-compass" style={{ color: "#ffffff", fontSize: "18px" }}></i>
              </div>
              <span
                style={{
                  color: "#ffffff",
                  fontSize: "24px",
                  fontWeight: "800",
                  letterSpacing: "-0.04em",
                }}
              >
                Nexora<span style={{ color: "var(--gyg-coral, #ff5533)" }}>.</span>
              </span>
            </Link>

            <p
              style={{
                color: "#a6b2c4",
                lineHeight: "1.7",
                fontSize: "14px",
                maxWidth: "380px",
                marginBottom: "20px",
              }}
            >
              A collection of practical React projects, API experiments and
              interactive web experiences — built to learn, explore and create.
            </p>

            {/* Tech Stack Badges */}
            <div className="d-flex flex-wrap gap-2 mb-2">
              <span className="gyg-footer-pill">
                <i className="fa-brands fa-react" style={{ color: "#61dafb" }}></i>
                React
              </span>
              <span className="gyg-footer-pill">
                <i className="fa-brands fa-bootstrap" style={{ color: "#8352fd" }}></i>
                Bootstrap
              </span>
              <span className="gyg-footer-pill">
                <i className="fa-solid fa-code" style={{ color: "#10b981" }}></i>
                REST API
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6
              style={{
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: "800",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "18px",
              }}
            >
              Explore
            </h6>

            <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
              <li>
                <Link to="/" className="gyg-footer-link">
                  <i className="fa-solid fa-angle-right" style={{ fontSize: 11, color: "var(--gyg-coral)" }}></i>
                  Discover
                </Link>
              </li>
              <li>
                <Link to="/Community" className="gyg-footer-link">
                  <i className="fa-solid fa-angle-right" style={{ fontSize: 11, color: "var(--gyg-coral)" }}></i>
                  Community
                </Link>
              </li>
              <li>
                <Link to="/Crud" className="gyg-footer-link">
                  <i className="fa-solid fa-angle-right" style={{ fontSize: 11, color: "var(--gyg-coral)" }}></i>
                  Students CRUD
                </Link>
              </li>
              <li>
                <Link to="/Vehicle" className="gyg-footer-link">
                  <i className="fa-solid fa-angle-right" style={{ fontSize: 11, color: "var(--gyg-coral)" }}></i>
                  Vehicle Fleet
                </Link>
              </li>
              <li>
                <Link to="/Products" className="gyg-footer-link">
                  <i className="fa-solid fa-angle-right" style={{ fontSize: 11, color: "var(--gyg-coral)" }}></i>
                  Shop Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6
              style={{
                color: "#ffffff",
                fontSize: "13px",
                fontWeight: "800",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "18px",
              }}
            >
              Collections
            </h6>

            <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
              <li>
                <Link to="/Electronics" className="gyg-footer-link">
                  <i className="fa-solid fa-laptop" style={{ fontSize: 12, color: "#d97706" }}></i>
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/Food" className="gyg-footer-link">
                  <i className="fa-solid fa-utensils" style={{ fontSize: 12, color: "#ea580c" }}></i>
                  Food & Recipes
                </Link>
              </li>
              <li>
                <Link to="/Crud" className="gyg-footer-link">
                  <i className="fa-solid fa-user-graduate" style={{ fontSize: 12, color: "#4f46e5" }}></i>
                  Student Data
                </Link>
              </li>
              <li>
                <Link to="/Vehicle" className="gyg-footer-link">
                  <i className="fa-solid fa-car" style={{ fontSize: 12, color: "#059669" }}></i>
                  Vehicle Data
                </Link>
              </li>
              <li>
                <Link to="/Admin" className="gyg-footer-link">
                  <i className="fa-solid fa-chart-pie" style={{ fontSize: 12, color: "#0071eb" }}></i>
                  Admin Analytics
                </Link>
              </li>
            </ul>
          </div>

          {/* GetYourGuide Style Highlight Banner Card */}
          <div className="col-12 col-md-4 col-lg-4">
            <div
              className="p-4 rounded-4 position-relative overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -50,
                  right: -50,
                  width: 140,
                  height: 140,
                  borderRadius: "50%",
                  background: "rgba(255, 85, 51, 0.15)",
                  filter: "blur(35px)",
                  pointerEvents: "none",
                }}
              />

              <span
                style={{
                  color: "var(--gyg-coral, #ff5533)",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                NEXORA EXPERIENCES
              </span>

              <h5
                style={{
                  color: "#ffffff",
                  fontSize: "19px",
                  fontWeight: "800",
                  marginTop: "8px",
                  marginBottom: "8px",
                }}
              >
                Learn. Build. Explore.
              </h5>

              <p
                style={{
                  color: "#a6b2c4",
                  fontSize: "13px",
                  lineHeight: "1.6",
                  marginBottom: "18px",
                }}
              >
                Small projects, real APIs and practical React development come
                together in one place.
              </p>

              <Link
                to="/"
                className="gyg-btn-primary"
                style={{ padding: "9px 20px", fontSize: "13px" }}
              >
                Explore Nexora
                <i className="fa-solid fa-arrow-right ms-1"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          background: "rgba(0, 0, 0, 0.18)",
          padding: "16px 0",
        }}
      >
        <div className="app-container">
          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 text-center text-md-start">
            <small style={{ color: "#8c97a8", fontSize: "12.5px" }}>
              © 2026 <strong style={{ color: "#ffffff" }}>Nexora</strong>. All rights reserved. Built with GetYourGuide visual architecture.
            </small>

            <div className="d-flex align-items-center gap-3">
              <span style={{ color: "#8c97a8", fontSize: "12px" }}>
                Active Stack:
              </span>
              <span className="gyg-footer-pill" style={{ fontSize: "11px", padding: "3px 10px" }}>
                <i className="fa-brands fa-react text-info"></i> React 19
              </span>
              <span className="gyg-footer-pill" style={{ fontSize: "11px", padding: "3px 10px" }}>
                <i className="fa-brands fa-bootstrap" style={{ color: "#c084fc" }}></i> Bootstrap 5
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
