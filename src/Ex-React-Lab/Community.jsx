import { Link } from "react-router-dom";

function Community() {
  const sections = [
    {
      title: "Student Management",
      description: "Explore the student directory and manage student records.",
      icon: "fa-user-graduate",
      color: "#4f46e5",
      background: "#eef2ff",
      link: "/Crud",
      button: "Explore Students",
      tag: "Directory",
    },
    {
      title: "Vehicle Rental",
      description: "Browse vehicle records and explore rental information.",
      icon: "fa-car-side",
      color: "#059669",
      background: "#e8f8f1",
      link: "/Vehicle",
      button: "Explore Vehicles",
      tag: "Fleet",
    },
    {
      title: "Electronics",
      description: "Discover electronics products and product details.",
      icon: "fa-laptop",
      color: "#d97706",
      background: "#fef3c7",
      link: "/Electronics",
      button: "Explore Products",
      tag: "Technology",
    },
    {
      title: "Food & Recipes",
      description: "Find recipes, ingredients and cooking instructions.",
      icon: "fa-utensils",
      color: "#ea580c",
      background: "#fff4e8",
      link: "/Food",
      button: "Explore Recipes",
      tag: "Culinary",
    },
    {
      title: "Shop Products",
      description: "Browse the products available in the Nexora shop.",
      icon: "fa-bag-shopping",
      color: "#0284c7",
      background: "#e8f5ff",
      link: "/Products",
      button: "Visit Shop",
      tag: "Shopping",
    },
    {
      title: "My Dashboard",
      description: "View website statistics and API record counts.",
      icon: "fa-chart-line",
      color: "var(--gyg-navy, #1a2b49)",
      background: "var(--gyg-surface-subtle, #f1f4f8)",
      link: "/Admin",
      button: "Open Dashboard",
      tag: "Analytics",
    },
  ];

  return (
    <div className="py-5" style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
      <div className="app-container">
        {/* =====================================================
            HERO SECTION: GetYourGuide Deep Navy Hub Banner
        ===================================================== */}
        <div
          className="rounded-4 p-4 p-md-5 mb-5 position-relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1a2b49 0%, #294472 100%)",
            color: "#ffffff",
            boxShadow: "0 14px 36px rgba(26, 43, 73, 0.12)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -60,
              right: -60,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "rgba(255, 85, 51, 0.15)",
              filter: "blur(50px)",
              pointerEvents: "none",
            }}
          />

          <div className="row align-items-center g-4 position-relative">
            <div className="col-12 col-lg-8">
              <span className="gyg-pill gyg-pill-coral mb-3">
                <i className="fa-solid fa-sparkles"></i>
                WELCOME TO NEXORA
              </span>

              <h1
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(32px, 4.4vw, 52px)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  marginBottom: "16px",
                }}
              >
                Discover More.
                <br />
                <span style={{ color: "var(--gyg-coral, #ff5533)" }}>
                  Explore More.
                </span>
              </h1>

              <p
                style={{
                  color: "#c3cedd",
                  maxWidth: "560px",
                  fontSize: "16px",
                  lineHeight: "1.7",
                  marginBottom: "28px",
                }}
              >
                Your place to explore products, students, vehicles, recipes
                and useful tools — all in one website.
              </p>

              <Link to="/" className="gyg-btn-primary">
                <i className="fa-solid fa-house"></i>
                Explore Home
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>

            <div className="col-12 col-lg-4 text-center">
              <div
                className="mx-auto d-flex align-items-center justify-content-center rounded-circle mb-3"
                style={{
                  width: "140px",
                  height: "140px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1.5px solid rgba(255, 255, 255, 0.18)",
                  boxShadow: "0 0 40px rgba(0, 0, 0, 0.2)",
                }}
              >
                <i
                  className="fa-solid fa-earth-asia"
                  style={{
                    fontSize: "65px",
                    color: "#ffffff",
                    opacity: 0.9,
                  }}
                ></i>
              </div>

              <div
                style={{
                  color: "#d0d9e5",
                  fontSize: "13.5px",
                  fontWeight: 600,
                }}
              >
                <i className="fa-solid fa-circle-check text-success me-2"></i>
                One platform. Many possibilities.
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            INTRODUCTION HEADER
        ===================================================== */}
        <div className="text-center mb-5">
          <span className="gyg-section-kicker">EXPLORE NEXORA</span>
          <h2 className="gyg-section-title">Everything in One Place</h2>
          <p className="gyg-section-desc mx-auto">
            Choose a section below to discover the different features available
            on the Nexora website.
          </p>
        </div>

        {/* =====================================================
            FEATURE CARDS (GetYourGuide collection cards)
        ===================================================== */}
        <div className="row g-4">
          {sections.map((section) => (
            <div className="col-12 col-sm-6 col-lg-4" key={section.title}>
              <div className="gyg-card p-4 d-flex flex-column h-100">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div
                    className="rounded-3 d-flex align-items-center justify-content-center"
                    style={{
                      width: "56px",
                      height: "56px",
                      background: section.background,
                      color: section.color,
                      fontSize: "22px",
                    }}
                  >
                    <i className={`fa-solid ${section.icon}`}></i>
                  </div>

                  <span className="gyg-pill gyg-pill-neutral py-1 px-2" style={{ fontSize: "10.5px" }}>
                    {section.tag}
                  </span>
                </div>

                <h4
                  style={{
                    fontSize: "20px",
                    fontWeight: 800,
                    color: "var(--gyg-navy)",
                    marginBottom: "8px",
                  }}
                >
                  {section.title}
                </h4>

                <p
                  style={{
                    fontSize: "14px",
                    lineHeight: "1.6",
                    color: "var(--gyg-text-secondary)",
                    marginBottom: "24px",
                    flexGrow: 1,
                  }}
                >
                  {section.description}
                </p>

                <div className="pt-3 border-top" style={{ borderColor: "var(--gyg-border-subtle)" }}>
                  <Link
                    to={section.link}
                    className="gyg-btn-outline w-100 justify-content-between"
                  >
                    <span>{section.button}</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* =====================================================
            COMMUNITY CALLOUT PANEL
        ===================================================== */}
        <div
          className="rounded-4 p-4 p-md-5 mt-5 text-center"
          style={{
            background: "#ffffff",
            border: "1px solid var(--gyg-border, #e2e5eb)",
            boxShadow: "0 8px 24px rgba(26, 43, 73, 0.05)",
          }}
        >
          <div
            className="rounded-circle mx-auto d-flex align-items-center justify-content-center mb-3"
            style={{
              width: "56px",
              height: "56px",
              background: "var(--gyg-amber-subtle, #fff8eb)",
              color: "var(--gyg-amber, #ff9d00)",
              fontSize: "22px",
            }}
          >
            <i className="fa-solid fa-lightbulb"></i>
          </div>

          <h3
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "var(--gyg-navy)",
              marginBottom: "8px",
            }}
          >
            Keep Exploring
          </h3>

          <p
            style={{
              color: "var(--gyg-text-secondary)",
              maxWidth: "540px",
              margin: "0 auto 24px",
              lineHeight: 1.6,
            }}
          >
            Discover the features, browse the collections and make the most
            of your Nexora experience.
          </p>

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <Link to="/" className="gyg-btn-primary">
              Get Started
              <i className="fa-solid fa-arrow-right"></i>
            </Link>

            <Link to="/Signup" className="gyg-btn-outline">
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Community;
