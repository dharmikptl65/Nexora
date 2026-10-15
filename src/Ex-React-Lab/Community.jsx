import React from "react";
import { Link } from "react-router-dom";

function Community() {
  const sections = [
    {
      title: "Student Management",
      description: "Explore the student directory and manage student records.",
      icon: "fa-user-graduate",
      color: "primary",
      link: "/Crud",
      button: "Explore Students",
    },
    {
      title: "Vehicle Rental",
      description: "Browse vehicle records and explore rental information.",
      icon: "fa-car-side",
      color: "success",
      link: "/Vehicle",
      button: "Explore Vehicles",
    },
    {
      title: "Electronics",
      description: "Discover electronics products and product details.",
      icon: "fa-laptop",
      color: "warning",
      link: "/Electronics",
      button: "Explore Products",
    },
    {
      title: "Food & Recipes",
      description: "Find recipes, ingredients and cooking instructions.",
      icon: "fa-utensils",
      color: "danger",
      link: "/Food",
      button: "Explore Recipes",
    },
    {
      title: "Shop Products",
      description: "Browse the products available in the Nexora shop.",
      icon: "fa-bag-shopping",
      color: "info",
      link: "/Products",
      button: "Visit Shop",
    },
    {
      title: "My Dashboard",
      description: "View website statistics and API record counts.",
      icon: "fa-chart-line",
      color: "dark",
      link: "/Admin",
      button: "Open Dashboard",
    },
  ];

  return (
    <div className="container py-5 mt-5">

      {/* HERO SECTION */}
      <div
        className="text-white rounded-4 p-4 p-md-5 mb-5 overflow-hidden position-relative"
        style={{
          background:
            "radial-gradient(circle at 85% 15%, rgba(139,92,246,0.55), transparent 35%), linear-gradient(120deg, #07152f 0%, #123c83 55%, #312e81 100%)",
          minHeight: "320px",
          boxShadow: "0 15px 40px rgba(20,40,100,0.18)",
        }}
      >
        <div className="row align-items-center g-4 position-relative">
          <div className="col-12 col-lg-8">

            <span
              className="badge rounded-pill px-3 py-2 mb-4"
              style={{
                background: "rgba(255,255,255,0.13)",
                border: "1px solid rgba(255,255,255,0.25)",
                color: "#dbeafe",
                letterSpacing: "1.5px",
              }}
            >
              WELCOME TO NEXORA
            </span>

            <h1
              className="fw-bold mb-3"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.4rem)",
                lineHeight: "1.15",
                letterSpacing: "-1px",
              }}
            >
              Discover More.
              <br />
              <span style={{ color: "#93c5fd" }}>
                Explore More.
              </span>
            </h1>

            <p
              className="mb-4"
              style={{
                color: "#dbeafe",
                maxWidth: "590px",
                fontSize: "1.05rem",
                lineHeight: "1.8",
              }}
            >
              Your place to explore products, students, vehicles, recipes
              and useful tools — all in one website.
            </p>

            <Link
              to="/"
              className="btn btn-light rounded-pill px-4 py-2 fw-semibold"
            >
              <i className="fa-solid fa-house me-2"></i>
              Explore Home
              <i className="fa-solid fa-arrow-right ms-2"></i>
            </Link>
          </div>

          <div className="col-12 col-lg-4 text-center">
            <div
              className="mx-auto d-flex align-items-center justify-content-center rounded-circle"
              style={{
                width: "170px",
                height: "170px",
                maxWidth: "100%",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.2)",
                boxShadow: "0 0 50px rgba(96,165,250,0.15)",
              }}
            >
              <i
                className="fa-solid fa-earth-asia"
                style={{
                  fontSize: "85px",
                  color: "#bfdbfe",
                }}
              ></i>
            </div>

            <p className="mt-3 mb-0" style={{ color: "#dbeafe" }}>
              <i className="fa-solid fa-circle-check me-2"></i>
              One platform. Many possibilities.
            </p>
          </div>
        </div>
      </div>

      {/* INTRODUCTION */}
      <div className="text-center mb-5">
        <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-2">
          EXPLORE NEXORA
        </span>

        <h2 className="fw-bold">Everything in One Place</h2>

        <p className="text-secondary mx-auto" style={{ maxWidth: "650px" }}>
          Choose a section below to discover the different features available
          on the Nexora website.
        </p>
      </div>

      {/* FEATURE CARDS */}
      <div className="row g-4">
        {sections.map((section) => (
          <div className="col-12 col-sm-6 col-lg-4" key={section.title}>
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4 d-flex flex-column">
                <div
                  className={`bg-${section.color}-subtle text-${section.color} rounded-4 d-flex align-items-center justify-content-center mb-4`}
                  style={{ width: "65px", height: "65px" }}
                >
                  <i className={`fa-solid ${section.icon} fs-3`}></i>
                </div>

                <h4 className="fw-bold">{section.title}</h4>

                <p className="text-secondary flex-grow-1">
                  {section.description}
                </p>

                <Link
                  to={section.link}
                  className={`btn btn-outline-${section.color} rounded-pill mt-2`}
                >
                  {section.button}
                  <i className="fa-solid fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* COMMUNITY MESSAGE */}
      <div className="bg-light border rounded-4 p-4 p-md-5 mt-5 text-center">
        <i className="fa-solid fa-lightbulb text-warning display-5 mb-3"></i>

        <h3 className="fw-bold">Keep Exploring</h3>

        <p className="text-secondary mb-4">
          Discover the features, browse the collections and make the most
          of your Nexora experience.
        </p>

        <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
          <Link to="/" className="btn btn-primary rounded-pill px-4">
            Get Started
          </Link>

          <Link
            to="/Signup"
            className="btn btn-outline-primary rounded-pill px-4"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Community;
