import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const colors = {
    white: "#FFFFFF",
    light: "#F7F8FC",
    lightBlue: "#EEF4FF",
    dark: "#111827",
    dark2: "#0F172A",
    text: "#172033",
    muted: "#6B7280",
    border: "#E5E7EB",
    blue: "#2563EB",
    indigo: "#4F46E5",
    purple: "#7C3AED",
  };

  const brandGradient =
    "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)";

  const softGradient =
    "linear-gradient(135deg, rgba(37,99,235,.10), rgba(79,70,229,.08), rgba(124,58,237,.10))";

  const experiences = [
    {
      number: "01",
      icon: "fa-solid fa-film",
      title: "Movie Library",
      text: "Find your next story. Explore movies, ratings, genres and characters.",
      link: "/Moviecard",
      label: "EXPLORE MOVIES",
    },
    {
      number: "02",
      icon: "fa-solid fa-laptop",
      title: "Tech Discoveries",
      text: "Explore smartphones, laptops and gadgets designed for everyday life.",
      link: "/Electronics",
      label: "EXPLORE TECH",
    },
    {
      number: "03",
      icon: "fa-solid fa-utensils",
      title: "Recipe Collection",
      text: "Discover new recipes, ingredients and flavours for your next meal.",
      link: "/Food",
      label: "EXPLORE FOOD",
    },
    {
      number: "04",
      icon: "fa-solid fa-users",
      title: "Smart Management",
      text: "Keep student information organized, accessible and easy to manage.",
      link: "/Crud",
      label: "MANAGE DATA",
    },
  ];

  const features = [
    {
      icon: "fa-solid fa-layer-group",
      title: "Everything Connected",
      text: "Different experiences come together inside one organized platform.",
    },
    {
      icon: "fa-solid fa-compass",
      title: "Simple Navigation",
      text: "Move between movies, products, recipes and data without confusion.",
    },
    {
      icon: "fa-solid fa-bolt",
      title: "Dynamic Experiences",
      text: "API-powered content keeps the experience interactive and engaging.",
    },
    {
      icon: "fa-solid fa-mobile-screen",
      title: "Responsive by Design",
      text: "Designed to work smoothly across desktop, tablet and mobile screens.",
    },
  ];

  return (
    <div
      style={{
        background: colors.white,
        color: colors.text,
        overflow: "hidden",
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      {/* ===================================================== 
          HERO 
      ===================================================== */}

      <section
        className="position-relative"
        style={{
          minHeight: "calc(100vh - 72px)",
          background: colors.white,
          padding: "90px 0 80px",
        }}
      >
        {/* Background decoration */}

        <div
          className="position-absolute rounded-circle"
          style={{
            width: "420px",
            height: "420px",
            right: "-180px",
            top: "-150px",
            background:
              "radial-gradient(circle, rgba(37,99,235,.13), rgba(37,99,235,0) 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="position-absolute rounded-circle"
          style={{
            width: "300px",
            height: "300px",
            left: "-160px",
            bottom: "-120px",
            background:
              "radial-gradient(circle, rgba(124,58,237,.10), rgba(124,58,237,0) 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container position-relative">
          <div className="row align-items-center g-5">
            {/* LEFT */}

            <div className="col-12 col-lg-7">
              <div
                className="d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2 mb-4"
                style={{
                  background: colors.lightBlue,
                  border: `1px solid rgba(37,99,235,.15)`,
                  color: colors.blue,
                  fontSize: "12px",
                  fontWeight: "700",
                  letterSpacing: "1.5px",
                }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: colors.blue,
                    display: "inline-block",
                  }}
                />
                WELCOME TO NEXORA
              </div>

              <h1
                className="fw-bold mb-4"
                style={{
                  fontSize: "clamp(52px, 8vw, 100px)",
                  lineHeight: ".94",
                  letterSpacing: "-4px",
                  maxWidth: "850px",
                }}
              >
                Your World.
                <br />
                <span
                  style={{
                    background: brandGradient,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  One Place.
                </span>
              </h1>

              <p
                className="mb-4"
                style={{
                  maxWidth: "650px",
                  color: colors.muted,
                  fontSize: "18px",
                  lineHeight: "1.8",
                }}
              >
                Discover movies worth watching, products worth exploring,
                recipes worth trying, and tools that make everyday tasks easier.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <a
                  href="#explore"
                  className="btn rounded-pill px-4 py-3 text-white fw-semibold"
                  style={{
                    background: brandGradient,
                    border: "none",
                    boxShadow: "0 12px 30px rgba(37,99,235,.20)",
                  }}
                >
                  Explore Now
                  <i className="fa-solid fa-arrow-right ms-2" />
                </a>

                <Link
                  to="/Signup"
                  className="btn rounded-pill px-4 py-3 fw-semibold"
                  style={{
                    background: colors.white,
                    color: colors.text,
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  Get Started
                  <i className="fa-solid fa-user-plus ms-2" />
                </Link>
              </div>

              {/* Mini stats */}

              <div className="row g-3">
                <div className="col-6 col-md-4">
                  <div>
                    <h4 className="fw-bold mb-1">04</h4>
                    <small style={{ color: colors.muted }}>Experiences</small>
                  </div>
                </div>

                <div className="col-6 col-md-4">
                  <div>
                    <h4 className="fw-bold mb-1">API</h4>
                    <small style={{ color: colors.muted }}>Dynamic Data</small>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div>
                    <h4 className="fw-bold mb-1">100%</h4>
                    <small style={{ color: colors.muted }}>Responsive</small>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT VISUAL */}

            <div className="col-12 col-lg-5">
              <div
                className="position-relative mx-auto"
                style={{
                  maxWidth: "500px",
                  minHeight: "500px",
                }}
              >
                {/* Main dashboard */}

                <div
                  className="position-absolute top-50 start-50 translate-middle rounded-4 p-3 p-md-4 shadow-lg"
                  style={{
                    width: "88%",
                    background: colors.dark,
                    border: "1px solid rgba(255,255,255,.10)",
                    transform: "translate(-50%, -50%) rotate(-3deg)",
                  }}
                >
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <div>
                      <small
                        style={{
                          color: "#9CA3AF",
                          letterSpacing: "1px",
                        }}
                      >
                        NEXORA
                      </small>

                      <h5 className="text-white fw-bold mb-0 mt-1">Discover</h5>
                    </div>

                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "42px",
                        height: "42px",
                        background: brandGradient,
                      }}
                    >
                      <i className="fa-solid fa-sparkles text-white" />
                    </div>
                  </div>

                  <div className="row g-2">
                    {[
                      ["fa-film", "Movies"],
                      ["fa-laptop", "Tech"],
                      ["fa-utensils", "Food"],
                      ["fa-users", "Students"],
                    ].map((item, index) => (
                      <div className="col-6" key={index}>
                        <div
                          className="rounded-3 p-3"
                          style={{
                            background: "#1F2937",
                            border: "1px solid rgba(255,255,255,.06)",
                          }}
                        >
                          <i
                            className={`fa-solid ${item[0]} mb-3`}
                            style={{
                              color:
                                index === 0
                                  ? "#60A5FA"
                                  : index === 1
                                    ? "#A78BFA"
                                    : index === 2
                                      ? "#F472B6"
                                      : "#34D399",
                            }}
                          />

                          <div className="text-white fw-semibold">
                            {item[1]}
                          </div>

                          <small style={{ color: "#9CA3AF" }}>Explore</small>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div
                    className="rounded-3 p-3 mt-3"
                    style={{
                      background: brandGradient,
                      width: "100%",
                      maxWidth: "100%",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      className="d-flex align-items-center"
                      style={{
                        width: "100%",
                        minWidth: 0,
                      }}
                    >
                      <div
                        style={{
                          flex: "1 1 auto",
                          minWidth: 0,
                        }}
                      >
                        <small
                          className="text-white opacity-75 d-block"
                          style={{
                            fontSize: "clamp(8px, 1.8vw, 12px)",
                            letterSpacing: "0.5px",
                            whiteSpace: "normal",
                            overflowWrap: "break-word",
                          }}
                        >
                          YOUR NEXT DISCOVERY
                        </small>

                        <div
                          className="text-white fw-bold mt-1"
                          style={{
                            fontSize: "clamp(13px, 2vw, 16px)",
                            lineHeight: "1.3",
                          }}
                        >
                          Start Exploring
                        </div>
                      </div>

                      <div
                        className="d-flex align-items-center justify-content-center flex-shrink-0 ms-2"
                        style={{
                          width: "32px",
                          height: "32px",
                        }}
                      >
                        <i
                          className="fa-solid fa-arrow-up-right-from-square text-white"
                          style={{
                            fontSize: "12px",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating card */}

                <div
                  className="position-absolute bg-white rounded-4 shadow-lg p-3"
                  style={{
                    width: "170px",
                    top: "8%",
                    right: "-2%",
                    transform: "rotate(6deg)",
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <small
                    style={{
                      color: colors.muted,
                      fontSize: "10px",
                      letterSpacing: "1px",
                    }}
                  >
                    DISCOVER
                  </small>

                  <div className="d-flex align-items-center gap-2 mt-2">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: "38px",
                        height: "38px",
                        background: colors.lightBlue,
                        color: colors.blue,
                      }}
                    >
                      <i className="fa-solid fa-compass" />
                    </div>

                    <strong style={{ fontSize: "13px" }}>Something New</strong>
                  </div>
                </div>

                {/* Floating number */}

                <div
                  className="position-absolute bg-white rounded-circle shadow-lg d-flex align-items-center justify-content-center"
                  style={{
                    width: "100px",
                    height: "100px",
                    left: "0",
                    bottom: "9%",
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <div className="text-center">
                    <strong
                      className="d-block"
                      style={{
                        fontSize: "25px",
                        background: brandGradient,
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      04
                    </strong>

                    <small
                      style={{
                        color: colors.muted,
                        fontSize: "9px",
                      }}
                    >
                      CATEGORIES
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== 
          BRAND STATEMENT 
      ===================================================== */}

      <section
        style={{
          background: colors.light,
          padding: "110px 0",
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-3">
              <div
                style={{
                  fontSize: "clamp(80px, 13vw, 170px)",
                  lineHeight: ".8",
                  fontWeight: "800",
                  color: "#E6E9EF",
                  letterSpacing: "-8px",
                }}
              >
                01
              </div>
            </div>

            <div className="col-12 col-lg-9">
              <div
                className="mb-3"
                style={{
                  color: colors.blue,
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                }}
              >
                WHAT YOU CAN DO
              </div>

              <h2
                className="fw-bold mb-4"
                style={{
                  fontSize: "clamp(36px, 5vw, 68px)",
                  lineHeight: "1",
                  letterSpacing: "-2px",
                }}
              >
                Everything You're Looking For,
                <br />
                <span style={{ color: colors.muted }}>in one place.</span>
              </h2>

              <p
                className="mb-0"
                style={{
                  maxWidth: "750px",
                  color: colors.muted,
                  fontSize: "17px",
                  lineHeight: "1.8",
                }}
              >
                Whether you are looking for your next movie, discovering a new
                gadget, trying something different in the kitchen, or managing
                information, Nexora keeps everything simple and connected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== 
          EXPLORE 
      ===================================================== */}

      <section
        id="explore"
        style={{
          background: colors.white,
          padding: "110px 0",
        }}
      >
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-4 mb-5">
            <div>
              <div
                className="mb-2"
                style={{
                  color: colors.blue,
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                }}
              >
                EXPLORE
              </div>

              <h2
                className="fw-bold mb-0"
                style={{
                  fontSize: "clamp(38px, 5vw, 65px)",
                  letterSpacing: "-2px",
                }}
              >
                Find Something
                <br />
                <span style={{ color: colors.muted }}>You'll Enjoy.</span>
              </h2>
            </div>

            <p
              className="mb-0"
              style={{
                maxWidth: "430px",
                color: colors.muted,
                lineHeight: "1.8",
              }}
            >
              Four different experiences, one simple platform. Choose where you
              want to start.
            </p>
          </div>

          <div className="row g-4">
            {/* Movie large card */}

            <div className="col-12 col-lg-7">
              <Link
                to="/Moviecard"
                className="text-decoration-none d-block h-100"
              >
                <div
                  className="rounded-4 p-4 p-md-5 h-100 position-relative overflow-hidden"
                  style={{
                    minHeight: "430px",
                    background: colors.dark,
                    color: colors.white,
                  }}
                >
                  <div
                    className="position-absolute rounded-circle"
                    style={{
                      width: "300px",
                      height: "300px",
                      right: "-100px",
                      bottom: "-130px",
                      background:
                        "radial-gradient(circle, rgba(37,99,235,.45), transparent 70%)",
                    }}
                  />

                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle mb-5"
                    style={{
                      width: "58px",
                      height: "58px",
                      background: "rgba(255,255,255,.08)",
                      border: "1px solid rgba(255,255,255,.10)",
                    }}
                  >
                    <i
                      className="fa-solid fa-film"
                      style={{ color: "#60A5FA" }}
                    />
                  </div>

                  <div className="position-relative">
                    <small
                      style={{
                        color: "#9CA3AF",
                        letterSpacing: "1.5px",
                      }}
                    >
                      01 / MOVIES
                    </small>

                    <h3
                      className="fw-bold mt-3 mb-3"
                      style={{
                        fontSize: "clamp(32px, 4vw, 55px)",
                        letterSpacing: "-2px",
                      }}
                    >
                      Movie
                      <br />
                      Library
                    </h3>

                    <p
                      className="mb-4"
                      style={{
                        maxWidth: "470px",
                        color: "#AAB2C0",
                        lineHeight: "1.7",
                      }}
                    >
                      Find your next story. Explore movies, ratings, genres and
                      characters.
                    </p>

                    <span
                      className="fw-semibold"
                      style={{
                        color: "#FFFFFF",
                        fontSize: "13px",
                      }}
                    >
                      EXPLORE MOVIES
                      <i className="fa-solid fa-arrow-right ms-2" />
                    </span>
                  </div>

                  <div
                    className="position-absolute d-none d-md-block"
                    style={{
                      right: "35px",
                      bottom: "30px",
                      fontSize: "100px",
                      fontWeight: "900",
                      color: "rgba(255,255,255,.035)",
                    }}
                  >
                    01
                  </div>
                </div>
              </Link>
            </div>

            {/* Tech */}

            <div className="col-12 col-lg-5">
              <Link
                to="/Electronics"
                className="text-decoration-none d-block h-100"
              >
                <div
                  className="rounded-4 p-4 p-md-5 h-100"
                  style={{
                    minHeight: "430px",
                    background: softGradient,
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle mb-5"
                    style={{
                      width: "58px",
                      height: "58px",
                      background: colors.white,
                      color: colors.indigo,
                      boxShadow: "0 10px 30px rgba(79,70,229,.10)",
                    }}
                  >
                    <i className="fa-solid fa-laptop" />
                  </div>

                  <small
                    style={{
                      color: colors.indigo,
                      fontWeight: "800",
                      letterSpacing: "1.5px",
                    }}
                  >
                    02 / TECHNOLOGY
                  </small>

                  <h3
                    className="fw-bold mt-3 mb-3"
                    style={{
                      fontSize: "clamp(30px, 3vw, 45px)",
                      letterSpacing: "-1px",
                    }}
                  >
                    Tech
                    <br />
                    Discoveries
                  </h3>

                  <p
                    style={{
                      color: colors.muted,
                      lineHeight: "1.7",
                    }}
                  >
                    Explore smartphones, laptops and gadgets designed for
                    everyday life.
                  </p>

                  <span
                    className="fw-semibold d-inline-block mt-3"
                    style={{
                      color: colors.indigo,
                      fontSize: "13px",
                    }}
                  >
                    EXPLORE TECH
                    <i className="fa-solid fa-arrow-right ms-2" />
                  </span>
                </div>
              </Link>
            </div>

            {/* Food */}

            <div className="col-12 col-md-6">
              <Link to="/Food" className="text-decoration-none d-block">
                <div
                  className="rounded-4 p-4 p-md-5"
                  style={{
                    minHeight: "340px",
                    background: "#FFF8F3",
                    border: "1px solid #F1E6DD",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "55px",
                        height: "55px",
                        background: "#FFFFFF",
                        color: "#EA580C",
                        boxShadow: "0 10px 25px rgba(234,88,12,.08)",
                      }}
                    >
                      <i className="fa-solid fa-utensils" />
                    </div>

                    <span
                      style={{
                        fontSize: "60px",
                        fontWeight: "800",
                        color: "rgba(234,88,12,.07)",
                      }}
                    >
                      03
                    </span>
                  </div>

                  <small
                    className="d-block mt-5"
                    style={{
                      color: "#EA580C",
                      fontWeight: "800",
                      letterSpacing: "1.5px",
                    }}
                  >
                    RECIPE COLLECTION
                  </small>

                  <h3 className="fw-bold mt-2 mb-3">Discover New Flavours.</h3>

                  <p
                    className="mb-0"
                    style={{
                      color: colors.muted,
                      lineHeight: "1.7",
                    }}
                  >
                    Discover new recipes, ingredients and flavours for your next
                    meal.
                  </p>
                </div>
              </Link>
            </div>

            {/* CRUD */}

            <div className="col-12 col-md-6">
              <Link to="/Crud" className="text-decoration-none d-block">
                <div
                  className="rounded-4 p-4 p-md-5"
                  style={{
                    minHeight: "340px",
                    background: colors.white,
                    border: `1px solid ${colors.border}`,
                    boxShadow: "0 15px 45px rgba(15,23,42,.05)",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "55px",
                        height: "55px",
                        background: colors.lightBlue,
                        color: colors.blue,
                      }}
                    >
                      <i className="fa-solid fa-users" />
                    </div>

                    <span
                      style={{
                        fontSize: "60px",
                        fontWeight: "800",
                        color: "#F1F3F6",
                      }}
                    >
                      04
                    </span>
                  </div>

                  <small
                    className="d-block mt-5"
                    style={{
                      color: colors.blue,
                      fontWeight: "800",
                      letterSpacing: "1.5px",
                    }}
                  >
                    SMART MANAGEMENT
                  </small>

                  <h3 className="fw-bold mt-2 mb-3">
                    Keep Everything Organized.
                  </h3>

                  <p
                    className="mb-0"
                    style={{
                      color: colors.muted,
                      lineHeight: "1.7",
                    }}
                  >
                    Keep student information organized, accessible and easy to
                    manage.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== 
          EXPERIENCE - DARK SECTION 
      ===================================================== */}

      <section
        style={{
          background: colors.dark2,
          color: colors.white,
          padding: "120px 0",
        }}
      >
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-lg-5">
              <div
                style={{
                  color: "#60A5FA",
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                }}
              >
                03 / THE EXPERIENCE
              </div>

              <h2
                className="fw-bold mt-3 mb-4"
                style={{
                  fontSize: "clamp(40px, 5vw, 70px)",
                  lineHeight: ".95",
                  letterSpacing: "-2px",
                }}
              >
                Explore.
                <br />
                Learn.
                <br />
                <span style={{ color: "#64748B" }}>Discover.</span>
              </h2>

              <p
                className="mb-0"
                style={{
                  color: "#94A3B8",
                  lineHeight: "1.8",
                  maxWidth: "430px",
                }}
              >
                Nexora is designed to keep your experience simple. Pick a
                category, explore the available information, and discover
                something new along the way.
              </p>
            </div>

            <div className="col-12 col-lg-7">
              {[
                ["01", "Choose Your Interest"],
                ["02", "Explore the Details"],
                ["03", "Keep Exploring"],
              ].map((item, index) => (
                <div
                  key={index}
                  className="d-flex gap-4 py-4"
                  style={{
                    borderBottom:
                      index !== 2 ? "1px solid rgba(255,255,255,.10)" : "none",
                  }}
                >
                  <div
                    style={{
                      color: "#60A5FA",
                      fontSize: "14px",
                      fontWeight: "800",
                      minWidth: "40px",
                    }}
                  >
                    {item[0]}
                  </div>

                  <div className="flex-grow-1">
                    <h4 className="fw-semibold mb-2">{item[1]}</h4>

                    <p
                      className="mb-0"
                      style={{
                        color: "#64748B",
                        lineHeight: "1.6",
                      }}
                    >
                      Discover the information and experience that belongs to
                      you.
                    </p>
                  </div>

                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: "40px",
                      height: "40px",
                      border: "1px solid rgba(255,255,255,.12)",
                    }}
                  >
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      style={{
                        fontSize: "12px",
                        color: "#94A3B8",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== 
          STATS 
      ===================================================== */}

      <section
        style={{
          background: colors.white,
          padding: "100px 0",
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="container">
          <div className="row g-0">
            {[
              ["04", "Experiences"],
              ["API", "Dynamic Data"],
              ["React", "Powered"],
              ["100%", "Responsive"],
            ].map((item, index) => (
              <div
                className="col-6 col-lg-3"
                key={index}
                style={{
                  borderRight:
                    index !== 3 ? `1px solid ${colors.border}` : "none",
                  borderBottom:
                    index < 2 ? `1px solid ${colors.border}` : "none",
                }}
              >
                <div className="p-4 p-md-5 text-center">
                  <div
                    className="fw-bold"
                    style={{
                      fontSize: "clamp(35px, 4vw, 55px)",
                      letterSpacing: "-2px",
                      background: brandGradient,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {item[0]}
                  </div>

                  <div
                    className="mt-2"
                    style={{
                      color: colors.muted,
                      fontSize: "13px",
                    }}
                  >
                    {item[1]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== 
          BEHIND NEXORA 
      ===================================================== */}

      <section
        style={{
          background: colors.light,
          padding: "110px 0",
        }}
      >
        <div className="container">
          <div className="row align-items-end g-4 mb-5">
            <div className="col-12 col-lg-7">
              <div
                style={{
                  color: colors.purple,
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                }}
              >
                BEHIND NEXORA
              </div>

              <h2
                className="fw-bold mt-3 mb-0"
                style={{
                  fontSize: "clamp(40px, 5vw, 68px)",
                  lineHeight: ".95",
                  letterSpacing: "-2px",
                }}
              >
                Built to be
                <br />
                <span style={{ color: colors.muted }}>
                  Simple & Interactive.
                </span>
              </h2>
            </div>

            <div className="col-12 col-lg-5">
              <p
                className="mb-0"
                style={{
                  color: colors.muted,
                  lineHeight: "1.8",
                }}
              >
                From dynamic API data to responsive interfaces, Nexora brings
                different parts of a modern web application together in one
                experience.
              </p>
            </div>
          </div>

          <div className="row g-3">
            {[
              ["fa-brands fa-react", "React", "Component Based"],
              ["fa-solid fa-database", "API Data", "Dynamic Content"],
              ["fa-brands fa-bootstrap", "Bootstrap", "Responsive UI"],
              [
                "fa-solid fa-wand-magic-sparkles",
                "Interactive",
                "Modern Experience",
              ],
            ].map((item, index) => (
              <div className="col-12 col-md-6 col-lg-3" key={index}>
                <div
                  className="bg-white rounded-4 p-4 h-100"
                  style={{
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center rounded-3 mb-4"
                    style={{
                      width: "48px",
                      height: "48px",
                      background: colors.lightBlue,
                      color: colors.blue,
                    }}
                  >
                    <i className={item[0]} />
                  </div>

                  <h5 className="fw-bold mb-2">{item[1]}</h5>

                  <p
                    className="mb-0"
                    style={{
                      color: colors.muted,
                      fontSize: "14px",
                    }}
                  >
                    {item[2]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== 
          WHY NEXORA 
      ===================================================== */}

      <section
        style={{
          background: colors.white,
          padding: "110px 0",
        }}
      >
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-5">
              <div
                className="rounded-4 p-4 p-md-5"
                style={{
                  background: colors.dark,
                  color: colors.white,
                  minHeight: "420px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  className="position-absolute rounded-circle"
                  style={{
                    width: "250px",
                    height: "250px",
                    right: "-80px",
                    top: "-70px",
                    background:
                      "radial-gradient(circle, rgba(99,102,241,.35), transparent 70%)",
                  }}
                />

                <div className="position-relative">
                  <small
                    style={{
                      color: "#60A5FA",
                      letterSpacing: "2px",
                      fontWeight: "800",
                    }}
                  >
                    WHY NEXORA
                  </small>

                  <h3
                    className="fw-bold mt-4"
                    style={{
                      fontSize: "clamp(34px, 4vw, 52px)",
                      lineHeight: "1",
                      letterSpacing: "-1px",
                    }}
                  >
                    One platform.
                    <br />
                    Many possibilities.
                  </h3>

                  <div
                    className="mt-5"
                    style={{
                      width: "70px",
                      height: "4px",
                      borderRadius: "10px",
                      background: brandGradient,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="row g-4">
                {features.map((feature, index) => (
                  <div className="col-12 col-md-6" key={index}>
                    <div>
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                        style={{
                          width: "48px",
                          height: "48px",
                          background: colors.lightBlue,
                          color: colors.blue,
                        }}
                      >
                        <i className={feature.icon} />
                      </div>

                      <h5 className="fw-bold">{feature.title}</h5>

                      <p
                        className="mb-0"
                        style={{
                          color: colors.muted,
                          fontSize: "14px",
                          lineHeight: "1.7",
                        }}
                      >
                        {feature.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== 
          QUICK ACCESS 
      ===================================================== */}

      <section
        style={{
          background: colors.light,
          padding: "100px 0",
          borderTop: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="container">
          <div className="row g-4 align-items-end mb-5">
            <div className="col-12 col-lg-7">
              <div
                style={{
                  color: colors.blue,
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "2px",
                }}
              >
                QUICK ACCESS
              </div>

              <h2
                className="fw-bold mt-3 mb-0"
                style={{
                  fontSize: "clamp(38px, 5vw, 65px)",
                  letterSpacing: "-2px",
                }}
              >
                Start wherever
                <br />
                <span style={{ color: colors.muted }}>you want.</span>
              </h2>
            </div>
          </div>

          <div className="row g-2">
            {[
              ["/Moviecard", "01", "Movies", "Find your next story", "fa-film"],
              [
                "/Electronics",
                "02",
                "Electronics",
                "Discover new tech",
                "fa-laptop",
              ],
              [
                "/Food",
                "03",
                "Recipes",
                "Find something delicious",
                "fa-utensils",
              ],
              [
                "/Crud",
                "04",
                "Student Management",
                "Manage information",
                "fa-users",
              ],
            ].map((item, index) => (
              <div className="col-12" key={index}>
                <Link to={item[0]} className="text-decoration-none">
                  <div
                    className="d-flex align-items-center gap-3 gap-md-4 p-3 p-md-4 rounded-4 bg-white"
                    style={{
                      border: `1px solid ${colors.border}`,
                    }}
                  >
                    <span
                      className="d-none d-sm-block"
                      style={{
                        color: "#A1A7B2",
                        fontSize: "12px",
                        fontWeight: "800",
                        minWidth: "30px",
                      }}
                    >
                      {item[1]}
                    </span>

                    <div
                      className="d-flex align-items-center justify-content-center rounded-3"
                      style={{
                        width: "50px",
                        height: "50px",
                        background: colors.lightBlue,
                        color: colors.blue,
                        flexShrink: 0,
                      }}
                    >
                      <i className={`fa-solid ${item[4]}`} />
                    </div>

                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-1">{item[2]}</h5>

                      <small style={{ color: colors.muted }}>{item[3]}</small>
                    </div>

                    <div
                      className="d-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "42px",
                        height: "42px",
                        border: `1px solid ${colors.border}`,
                        color: colors.text,
                        flexShrink: 0,
                      }}
                    >
                      <i className="fa-solid fa-arrow-right" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================== 
          FINAL CTA - DARK 
      ===================================================== */}

      <section
        style={{
          background: colors.dark2,
          color: colors.white,
          padding: "120px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="position-absolute top-50 start-50 translate-middle rounded-circle"
          style={{
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(79,70,229,.18), rgba(15,23,42,0) 68%)",
            pointerEvents: "none",
          }}
        />

        <div className="container position-relative text-center">
          <div
            className="mb-3"
            style={{
              color: "#60A5FA",
              fontSize: "12px",
              fontWeight: "800",
              letterSpacing: "2px",
            }}
          >
            YOUR NEXT DISCOVERY
          </div>

          <h2
            className="fw-bold"
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: "1.2",
              whiteSpace: "nowrap",
            }}
          >
            There's More to Explore.
          </h2>

          <p
            className="mx-auto mb-5"
            style={{
              maxWidth: "600px",
              color: "#94A3B8",
              fontSize: "16px",
              lineHeight: "1.8",
            }}
          >
            Pick a section, start exploring, and discover what Nexora has to
            offer.
          </p>

          <a
            href="#explore"
            className="btn rounded-pill px-5 py-3 fw-semibold text-white"
            style={{
              background: brandGradient,
              border: "none",
              boxShadow: "0 15px 40px rgba(37,99,235,.25)",
            }}
          >
            Start Exploring
            <i className="fa-solid fa-arrow-up-right-from-square ms-2" />
          </a>
        </div>
      </section>
    </div>
  );
}

export default Home;
