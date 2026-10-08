import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Admin() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("signupUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // =========================================================
  // NO USER FOUND
  // =========================================================

  if (!user) {
    return (
      <div className="container py-5 mt-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5">
            <div className="card shadow border-0 rounded-4 text-center p-4">
              <div className="card-body">
                <div
                  className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                  style={{
                    width: "70px",
                    height: "70px",
                  }}
                >
                  <i className="fa-solid fa-user fa-2x"></i>
                </div>

                <h3 className="fw-bold mb-2">No User Found</h3>

                <p className="text-muted mb-4">
                  Please create your Nexora account first.
                </p>

                <Link
                  to="/Signup"
                  className="btn btn-primary px-4 rounded-pill"
                >
                  <i className="fa-solid fa-user-plus me-2"></i>
                  Create Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // USER PROFILE
  // =========================================================

  return (
    <div className="container py-5 mt-5">
      {/* =====================================================
          PROFILE HEADER
      ===================================================== */}

      <div className="row justify-content-center mb-4">
        <div className="col-12 col-lg-10">
          <div className="d-flex align-items-center gap-3">
            {/* USER AVATAR */}

            <div
              className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
              style={{
                width: "80px",
                height: "80px",
                fontSize: "30px",
              }}
            >
              {user.firstName ? user.firstName.charAt(0).toUpperCase() : "U"}
            </div>

            {/* USER NAME */}

            <div>
              <small className="text-primary fw-bold">NEXORA MEMBER</small>

              <h1 className="fw-bold mb-1">
                {user.firstName} {user.lastName}
              </h1>

              <p className="text-muted mb-0">Welcome back to Nexora.</p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          PROFILE CARD
      ===================================================== */}

      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="card shadow border-0 rounded-4">
            <div className="card-body p-4 p-md-5">
              {/* CARD HEADER */}

              <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
                <div>
                  <small className="text-primary fw-bold">
                    ACCOUNT INFORMATION
                  </small>

                  <h3 className="fw-bold mb-0 mt-1">Personal Details</h3>
                </div>

                <div className="text-primary fs-3">
                  <i className="fa-solid fa-user-pen"></i>
                </div>
              </div>

              {/* =================================================
                  USER DETAILS
              ================================================= */}

              <div className="row g-3">
                {/* FIRST NAME */}

                <div className="col-12 col-md-6">
                  <div className="border rounded-3 p-3 h-100">
                    <div className="d-flex align-items-center gap-3">
                      <div className="text-primary fs-4">
                        <i className="fa-solid fa-user"></i>
                      </div>

                      <div>
                        <small className="text-muted d-block">First Name</small>

                        <strong>{user.firstName}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* LAST NAME */}

                <div className="col-12 col-md-6">
                  <div className="border rounded-3 p-3 h-100">
                    <div className="d-flex align-items-center gap-3">
                      <div className="text-primary fs-4">
                        <i className="fa-solid fa-user"></i>
                      </div>

                      <div>
                        <small className="text-muted d-block">Last Name</small>

                        <strong>{user.lastName}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* =================================================
                  BUTTONS
              ================================================= */}

              <div className="d-flex flex-column flex-sm-row justify-content-end gap-2 mt-4">
                <Link
                  to="/"
                  className="btn btn-outline-secondary rounded-pill px-4"
                >
                  <i className="fa-solid fa-house me-2"></i>
                  Go Home
                </Link>

                <Link
                  to="/Movies"
                  className="btn btn-primary rounded-pill px-4"
                >
                  <i className="fa-solid fa-film me-2"></i>
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
