import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [signupLoading, setSignupLoading] = useState(false);

  const [firstNameError, setFirstNameError] = useState("");
  const [lastNameError, setLastNameError] = useState("");

  const brandGradient =
    "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)";

  useEffect(() => {
    const user = localStorage.getItem("signupUser");

    if (user) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const first = firstName.trim().replace(/\s+/g, " ");
    const last = lastName.trim().replace(/\s+/g, " ");

    // Allow letters, spaces, hyphens and apostrophes.
    const namePattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

    let isValid = true;

    setFirstNameError("");
    setLastNameError("");

    if (!first) {
      setFirstNameError("First name is required.");
      isValid = false;
    } else if (first.length < 2) {
      setFirstNameError("First name must contain at least 2 characters.");
      isValid = false;
    } else if (!namePattern.test(first)) {
      setFirstNameError(
        "Use letters only. Numbers and special symbols are not allowed.",
      );
      isValid = false;
    }

    if (!last) {
      setLastNameError("Last name is required.");
      isValid = false;
    } else if (last.length < 2) {
      setLastNameError("Last name must contain at least 2 characters.");
      isValid = false;
    } else if (!namePattern.test(last)) {
      setLastNameError(
        "Use letters only. Numbers and special symbols are not allowed.",
      );
      isValid = false;
    }

    if (!isValid) return;

    setSignupLoading(true);

    const userData = {
      firstName: first,
      lastName: last,
    };

    setTimeout(() => {
      localStorage.setItem("signupUser", JSON.stringify(userData));
      navigate("/");
    }, 1000);
  };

  const inputStyle = {
    height: "50px",
    borderRadius: "14px",
    border: "1px solid #DCE3EF",
    background: "#F9FAFB",
    paddingLeft: "43px",
    paddingRight: "15px",
    color: "#111827",
    fontSize: "14px",
    boxShadow: "none",
    transition: "all 0.2s ease",
  };

  const labelStyle = {
    color: "#374151",
    fontSize: "12px",
    fontWeight: "700",
  };

  const iconStyle = {
    left: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#9CA3AF",
    fontSize: "14px",
  };

  return (
    <>
      {/* SIGNUP PAGE */}

      <div
        style={{
          minHeight: "calc(100vh - 70px)",
          background: "#F7F8FC",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          padding: "60px 15px",
        }}
      >
        {/* BACKGROUND GLOW 1 */}

        <div
          style={{
            position: "absolute",
            width: "380px",
            height: "380px",
            borderRadius: "50%",
            background: "rgba(37,99,235,0.12)",
            filter: "blur(80px)",
            top: "-150px",
            left: "-120px",
          }}
        ></div>

        {/* BACKGROUND GLOW 2 */}

        <div
          style={{
            position: "absolute",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background: "rgba(124,58,237,0.10)",
            filter: "blur(80px)",
            bottom: "-140px",
            right: "-100px",
          }}
        ></div>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
              {/* SIGNUP CARD */}

              {/* BACK BUTTON - OUTSIDE THE SIGNUP CARD */}

              <div className="mb-3">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="btn d-inline-flex align-items-center gap-2 rounded-pill"
                  style={{
                    background: "#FFFFFF",
                    color: "#374151",
                    border: "1px solid #E5E7EB",
                    padding: "10px 18px",
                    fontSize: "13px",
                    fontWeight: "600",
                    boxShadow: "0 4px 12px rgba(15,23,42,0.05)",
                  }}
                >
                  <i className="fa-solid fa-arrow-left"></i>
                  Back
                </button>
              </div>

              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  borderRadius: "28px",
                  overflow: "hidden",
                  boxShadow: "0 25px 70px rgba(15,23,42,0.10)",
                }}
              >
                {/* TOP VISUAL - UNCHANGED */}

                <div
                  style={{
                    height: "175px",
                    position: "relative",
                    overflow: "hidden",
                    background: "#111827",
                  }}
                >
                  <img
                    src="https://cdn.21st.dev/assets/mirror/34/34deb6335ecf73e9008dc9907d50b9a2874b44f2bcbe233f4aa77e24da9ab071.png"
                    alt="Signup"
                    className="w-100 h-100"
                    style={{
                      objectFit: "cover",
                      display: "block",
                    }}
                  />

                  {/* IMAGE OVERLAY */}

                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(135deg, rgba(17,24,39,0.78), rgba(37,99,235,0.35), rgba(124,58,237,0.55))",
                    }}
                  ></div>

                  {/* LOGO / BRAND */}

                  <div
                    className="position-absolute d-flex align-items-center gap-2"
                    style={{
                      top: "22px",
                      left: "22px",
                      color: "#FFFFFF",
                    }}
                  >
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3"
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "rgba(255,255,255,0.16)",
                        border: "1px solid rgba(255,255,255,0.25)",
                        backdropFilter: "blur(10px)",
                      }}
                    >
                      <i
                        className="fa-solid fa-layer-group"
                        style={{ fontSize: "15px" }}
                      ></i>
                    </div>

                    <span
                      className="fw-bold"
                      style={{
                        fontSize: "18px",
                        letterSpacing: "-0.5px",
                      }}
                    >
                      Nexora
                    </span>
                  </div>

                  {/* TOP RIGHT BADGE */}

                  <div
                    className="position-absolute rounded-pill"
                    style={{
                      top: "24px",
                      right: "22px",
                      padding: "7px 12px",
                      background: "rgba(255,255,255,0.14)",
                      border: "1px solid rgba(255,255,255,0.22)",
                      color: "#FFFFFF",
                      fontSize: "10px",
                      fontWeight: "800",
                      letterSpacing: "1px",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    WELCOME
                  </div>

                  {/* IMAGE BOTTOM TEXT */}

                  <div
                    className="position-absolute"
                    style={{
                      left: "22px",
                      bottom: "20px",
                    }}
                  >
                    <div
                      style={{
                        color: "#D1D5DB",
                        fontSize: "10px",
                        fontWeight: "700",
                        letterSpacing: "1.5px",
                        marginBottom: "5px",
                      }}
                    >
                      YOUR JOURNEY STARTS HERE
                    </div>

                    <h4
                      className="text-white fw-bold mb-0"
                      style={{
                        fontSize: "22px",
                        letterSpacing: "-0.7px",
                      }}
                    >
                      Join Nexora.
                    </h4>
                  </div>
                </div>

                {/* FORM CONTENT */}

                <div className="p-4 p-md-5">
                  {/* HEADING */}

                  <div className="mb-4">
                    <div
                      className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                      style={{
                        background: "#EEF4FF",
                        color: "#2563EB",
                        fontSize: "10px",
                        fontWeight: "800",
                        letterSpacing: "1.2px",
                      }}
                    >
                      <i className="fa-solid fa-user-plus"></i>
                      CREATE ACCOUNT
                    </div>

                    <h1
                      className="fw-bold mb-2"
                      style={{
                        color: "#111827",
                        fontSize: "30px",
                        letterSpacing: "-1.2px",
                      }}
                    >
                      Create Account
                    </h1>

                    <p
                      className="mb-0"
                      style={{
                        color: "#6B7280",
                        fontSize: "13px",
                        lineHeight: "1.7",
                      }}
                    >
                      Enter your name to get started with Nexora.
                    </p>
                  </div>

                  {/* FORM */}

                  <form onSubmit={handleSubmit} noValidate>
                    {/* FIRST NAME */}

                    <div className="mb-3">
                      <label
                        htmlFor="firstName"
                        className="form-label mb-2"
                        style={labelStyle}
                      >
                        First Name
                      </label>

                      <div className="position-relative">
                        <i
                          className="fa-regular fa-user position-absolute"
                          style={iconStyle}
                        ></i>

                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          className="form-control"
                          placeholder="Enter first name"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            setFirstNameError("");
                          }}
                          maxLength={50}
                          autoComplete="given-name"
                          aria-invalid={Boolean(firstNameError)}
                          aria-describedby={
                            firstNameError ? "firstNameError" : undefined
                          }
                          style={{
                            ...inputStyle,
                            borderColor: firstNameError ? "#DC2626" : "#DCE3EF",
                          }}
                        />
                      </div>

                      {firstNameError && (
                        <div
                          id="firstNameError"
                          className="text-danger mt-2"
                          style={{ fontSize: "12px" }}
                        >
                          {firstNameError}
                        </div>
                      )}
                    </div>

                    {/* LAST NAME */}

                    <div className="mb-4">
                      <label
                        htmlFor="lastName"
                        className="form-label mb-2"
                        style={labelStyle}
                      >
                        Last Name
                      </label>

                      <div className="position-relative">
                        <i
                          className="fa-regular fa-id-card position-absolute"
                          style={iconStyle}
                        ></i>

                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          className="form-control"
                          placeholder="Enter last name"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(e.target.value);
                            setLastNameError("");
                          }}
                          maxLength={50}
                          autoComplete="family-name"
                          aria-invalid={Boolean(lastNameError)}
                          aria-describedby={
                            lastNameError ? "lastNameError" : undefined
                          }
                          style={{
                            ...inputStyle,
                            borderColor: lastNameError ? "#DC2626" : "#DCE3EF",
                          }}
                        />
                      </div>

                      {lastNameError && (
                        <div
                          id="lastNameError"
                          className="text-danger mt-2"
                          style={{ fontSize: "12px" }}
                        >
                          {lastNameError}
                        </div>
                      )}
                    </div>

                    {/* SIGNUP BUTTON */}

                    <button
                      type="submit"
                      className="btn w-100 rounded-pill"
                      disabled={signupLoading}
                      style={{
                        height: "50px",
                        background: brandGradient,
                        color: "#FFFFFF",
                        border: "none",
                        fontSize: "14px",
                        fontWeight: "700",
                        boxShadow: "0 8px 20px rgba(79,70,229,0.22)",
                        transition: "all 0.2s ease",
                      }}
                    >
                      {signupLoading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Creating Account...
                        </>
                      ) : (
                        <>
                          Create Account
                          <i className="fa-solid fa-arrow-right ms-2"></i>
                        </>
                      )}
                    </button>
                  </form>

                  {/* BOTTOM NOTE */}

                  <div className="text-center mt-4">
                    <div
                      className="d-flex align-items-center justify-content-center gap-2"
                      style={{
                        color: "#9CA3AF",
                        fontSize: "11px",
                      }}
                    >
                      <i className="fa-solid fa-shield-halved"></i>
                      Simple and secure signup
                    </div>
                  </div>
                </div>
              </div>

              {/* FOOT NOTE */}

              <p
                className="text-center mt-4 mb-0"
                style={{
                  color: "#9CA3AF",
                  fontSize: "11px",
                }}
              >
                Explore. Learn. Build.{" "}
                <span className="fw-bold" style={{ color: "#4F46E5" }}>
                  Nexora
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;
