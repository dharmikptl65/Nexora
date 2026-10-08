import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function Studentcruddetails() {
  const [data, setData] = useState([]);

  const { id } = useParams();
  const navigate = useNavigate();

  const apiurl =
    "https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata/" + id;

  const brandGradient =
    "linear-gradient(135deg, #2563EB 0%, #4F46E5 55%, #7C3AED 100%)";

  useEffect(() => {
    fetch(apiurl)
      .then((res) => res.json())
      .then((res) => {
        setData([res]);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) {
      return;
    }

    fetch(apiurl, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((res) => {
        navigate("/Crud");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <>
      {/* =========================================================
          PAGE
      ========================================================= */}

      <div
        style={{
          background: "#F7F8FC",
          minHeight: "100vh",
          paddingTop: "55px",
          paddingBottom: "70px",
        }}
      >
        <div className="container">
          {/* =====================================================
              PAGE HEADER
          ===================================================== */}

          <div className="row align-items-end g-4 mb-5">
            <div className="col-lg-8">
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                style={{
                  background: "#EEF4FF",
                  color: "#2563EB",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "1.5px",
                }}
              >
                <i className="fa-solid fa-user-graduate"></i>
                STUDENT MANAGEMENT
              </div>

              <h1
                className="fw-bold mb-2"
                style={{
                  color: "#111827",
                  fontSize: "clamp(34px, 5vw, 58px)",
                  letterSpacing: "-2px",
                  lineHeight: "1.05",
                }}
              >
                Student Details.
              </h1>

              <p
                className="mb-0"
                style={{
                  color: "#6B7280",
                  fontSize: "16px",
                  lineHeight: "1.7",
                  maxWidth: "650px",
                }}
              >
                Complete information about the selected student, academic
                profile and contact details.
              </p>
            </div>
          </div>

          {/* =====================================================
              STUDENT DATA
          ===================================================== */}

          {data.map((stu) => {
            return (
              <React.Fragment key={stu.id}>
                {/* =================================================
                    MAIN STUDENT CARD
                ================================================= */}

                <div
                  className="bg-white overflow-hidden"
                  style={{
                    borderRadius: "28px",
                    border: "1px solid #E5E7EB",
                    boxShadow: "0 25px 70px rgba(15,23,42,0.08)",
                  }}
                >
                  <div className="row g-0">
                    {/* =============================================
                        IMAGE SECTION
                    ============================================= */}

                    <div className="col-lg-5">
                      <div
                        style={{
                          minHeight: "560px",
                          height: "100%",
                          position: "relative",
                          overflow: "hidden",
                          background: "#111827",
                        }}
                      >
                        <img
                          src={stu.image}
                          alt={stu.studentName}
                          className="w-100 h-100"
                          style={{
                            minHeight: "560px",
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
                              "linear-gradient(to top, rgba(15,23,42,0.86), rgba(15,23,42,0.08) 60%, rgba(15,23,42,0.18))",
                          }}
                        ></div>

                        {/* TOP BADGE */}

                        <div
                          style={{
                            position: "absolute",
                            top: "25px",
                            left: "25px",
                            background: "rgba(255,255,255,0.94)",
                            color: "#111827",
                            borderRadius: "50px",
                            padding: "9px 15px",
                            fontSize: "11px",
                            fontWeight: "800",
                            letterSpacing: "0.5px",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                          }}
                        >
                          <i
                            className="fa-solid fa-id-card me-2"
                            style={{ color: "#4F46E5" }}
                          ></i>
                          STUDENT PROFILE
                        </div>

                        {/* IMAGE BOTTOM CONTENT */}

                        <div
                          style={{
                            position: "absolute",
                            left: "25px",
                            right: "25px",
                            bottom: "25px",
                          }}
                        >
                          <div
                            className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill mb-3"
                            style={{
                              background: "rgba(255,255,255,0.13)",
                              border: "1px solid rgba(255,255,255,0.22)",
                              color: "#FFFFFF",
                              backdropFilter: "blur(10px)",
                              WebkitBackdropFilter: "blur(10px)",
                              fontSize: "12px",
                              fontWeight: "700",
                            }}
                          >
                            <i className="fa-solid fa-location-dot"></i>
                            {stu.city}
                          </div>

                          <h2
                            className="text-white fw-bold mb-2"
                            style={{
                              fontSize: "clamp(28px, 4vw, 43px)",
                              letterSpacing: "-1.5px",
                              lineHeight: "1.08",
                            }}
                          >
                            {stu.studentName}
                          </h2>

                          <div
                            className="d-flex flex-wrap align-items-center gap-2"
                            style={{
                              color: "#D1D5DB",
                              fontSize: "13px",
                            }}
                          >
                            <span>Roll No. {stu.rollNo}</span>

                            <span style={{ color: "#6B7280" }}>•</span>

                            <span>{stu.subject}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* =============================================
                        DETAILS SECTION
                    ============================================= */}

                    <div className="col-lg-7">
                      <div className="p-4 p-md-5">
                        {/* DETAILS HEADER */}

                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
                          <div>
                            <div
                              style={{
                                color: "#9CA3AF",
                                fontSize: "10px",
                                fontWeight: "800",
                                letterSpacing: "1.7px",
                                marginBottom: "7px",
                              }}
                            >
                              PROFILE OVERVIEW
                            </div>

                            <h3
                              className="fw-bold mb-0"
                              style={{
                                color: "#111827",
                                fontSize: "25px",
                                letterSpacing: "-0.7px",
                              }}
                            >
                              Student Information
                            </h3>
                          </div>

                          <div
                            className="d-flex align-items-center gap-2 px-3 py-2 rounded-pill"
                            style={{
                              background: "#EEF4FF",
                              color: "#2563EB",
                              fontSize: "12px",
                              fontWeight: "800",
                            }}
                          >
                            <i className="fa-solid fa-circle-check"></i>
                            Active Profile
                          </div>
                        </div>

                        {/* =========================================
                            INFORMATION GRID
                        ========================================= */}

                        <div className="row g-3">
                          {/* STUDENT NAME */}

                          <div className="col-12 col-md-6">
                            <div
                              className="p-3 rounded-4 h-100"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#EEF4FF",
                                  color: "#2563EB",
                                }}
                              >
                                <i className="fa-solid fa-user"></i>
                              </div>

                              <small
                                style={{
                                  color: "#9CA3AF",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                }}
                              >
                                Student Name
                              </small>

                              <div
                                className="fw-bold mt-1"
                                style={{
                                  color: "#111827",
                                  fontSize: "14px",
                                }}
                              >
                                {stu.studentName}
                              </div>
                            </div>
                          </div>

                          {/* ROLL NO */}

                          <div className="col-12 col-md-6">
                            <div
                              className="p-3 rounded-4 h-100"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#F3E8FF",
                                  color: "#7C3AED",
                                }}
                              >
                                <i className="fa-solid fa-hashtag"></i>
                              </div>

                              <small
                                style={{
                                  color: "#9CA3AF",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                }}
                              >
                                Roll No
                              </small>

                              <div
                                className="fw-bold mt-1"
                                style={{
                                  color: "#111827",
                                  fontSize: "14px",
                                }}
                              >
                                {stu.rollNo}
                              </div>
                            </div>
                          </div>

                          {/* ENROLLMENT */}

                          <div className="col-12 col-md-6">
                            <div
                              className="p-3 rounded-4 h-100"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#ECFDF5",
                                  color: "#059669",
                                }}
                              >
                                <i className="fa-solid fa-id-badge"></i>
                              </div>

                              <small
                                style={{
                                  color: "#9CA3AF",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                }}
                              >
                                Enrollment
                              </small>

                              <div
                                className="fw-bold mt-1"
                                style={{
                                  color: "#111827",
                                  fontSize: "14px",
                                }}
                              >
                                {stu.enroll}
                              </div>
                            </div>
                          </div>

                          {/* SUBJECT */}

                          <div className="col-12 col-md-6">
                            <div
                              className="p-3 rounded-4 h-100"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#FFF7ED",
                                  color: "#EA580C",
                                }}
                              >
                                <i className="fa-solid fa-book-open"></i>
                              </div>

                              <small
                                style={{
                                  color: "#9CA3AF",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                }}
                              >
                                Subject
                              </small>

                              <div
                                className="fw-bold mt-1"
                                style={{
                                  color: "#111827",
                                  fontSize: "14px",
                                }}
                              >
                                {stu.subject}
                              </div>
                            </div>
                          </div>

                          {/* SPI */}

                          <div className="col-12 col-md-6">
                            <div
                              className="p-3 rounded-4 h-100"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#EEF2FF",
                                  color: "#4F46E5",
                                }}
                              >
                                <i className="fa-solid fa-chart-line"></i>
                              </div>

                              <small
                                style={{
                                  color: "#9CA3AF",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                }}
                              >
                                SPI
                              </small>

                              <div
                                className="fw-bold mt-1"
                                style={{
                                  color: "#111827",
                                  fontSize: "14px",
                                }}
                              >
                                {stu.spi}
                              </div>
                            </div>
                          </div>

                          {/* PHONE */}

                          <div className="col-12 col-md-6">
                            <div
                              className="p-3 rounded-4 h-100"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div
                                className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                                style={{
                                  width: "38px",
                                  height: "38px",
                                  background: "#FDF2F8",
                                  color: "#DB2777",
                                }}
                              >
                                <i className="fa-solid fa-phone"></i>
                              </div>

                              <small
                                style={{
                                  color: "#9CA3AF",
                                  fontSize: "10px",
                                  fontWeight: "700",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                }}
                              >
                                Phone
                              </small>

                              <div
                                className="fw-bold mt-1"
                                style={{
                                  color: "#111827",
                                  fontSize: "14px",
                                  wordBreak: "break-word",
                                }}
                              >
                                {stu.phone}
                              </div>
                            </div>
                          </div>

                          {/* ADDRESS */}

                          <div className="col-12">
                            <div
                              className="p-3 rounded-4"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div className="d-flex gap-3 align-items-start">
                                <div
                                  className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                                  style={{
                                    width: "38px",
                                    height: "38px",
                                    background: "#F3E8FF",
                                    color: "#7C3AED",
                                  }}
                                >
                                  <i className="fa-solid fa-location-dot"></i>
                                </div>

                                <div>
                                  <small
                                    style={{
                                      color: "#9CA3AF",
                                      fontSize: "10px",
                                      fontWeight: "700",
                                      textTransform: "uppercase",
                                      letterSpacing: "0.6px",
                                    }}
                                  >
                                    Address
                                  </small>

                                  <p
                                    className="fw-semibold mb-0 mt-1"
                                    style={{
                                      color: "#374151",
                                      fontSize: "14px",
                                      lineHeight: "1.6",
                                    }}
                                  >
                                    {stu.address}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* CITY */}

                          <div className="col-12">
                            <div
                              className="p-3 rounded-4"
                              style={{
                                background: "#F7F8FC",
                                border: "1px solid #E5E7EB",
                              }}
                            >
                              <div className="d-flex gap-3 align-items-center">
                                <div
                                  className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                                  style={{
                                    width: "38px",
                                    height: "38px",
                                    background: "#ECFDF5",
                                    color: "#059669",
                                  }}
                                >
                                  <i className="fa-solid fa-city"></i>
                                </div>

                                <div>
                                  <small
                                    style={{
                                      color: "#9CA3AF",
                                      fontSize: "10px",
                                      fontWeight: "700",
                                      textTransform: "uppercase",
                                      letterSpacing: "0.6px",
                                    }}
                                  >
                                    City
                                  </small>

                                  <div
                                    className="fw-bold mt-1"
                                    style={{
                                      color: "#111827",
                                      fontSize: "14px",
                                    }}
                                  >
                                    {stu.city}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* =========================================
                            ACTION BUTTONS
                        ========================================= */}

                        <div
                          className="d-flex flex-wrap gap-2 pt-4 mt-4"
                          style={{
                            borderTop: "1px solid #E5E7EB",
                          }}
                        >
                          <Link
                            to="/Crud"
                            className="btn rounded-pill px-4 py-2 text-decoration-none"
                            style={{
                              background: brandGradient,
                              color: "#FFFFFF",
                              border: "none",
                              fontSize: "13px",
                              fontWeight: "700",
                              boxShadow: "0 8px 22px rgba(79,70,229,0.22)",
                            }}
                          >
                            <i className="fa-solid fa-arrow-left me-2"></i>
                            Back to Students
                          </Link>

                          <button
                            className="btn rounded-pill px-4 py-2"
                            type="button"
                            onClick={handleDelete}
                            style={{
                              background: "#FFF1F2",
                              color: "#DC2626",
                              border: "1px solid #FECDD3",
                              fontSize: "13px",
                              fontWeight: "700",
                            }}
                          >
                            <i className="fa-solid fa-trash-can me-2"></i>
                            Delete Student
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    BOTTOM INFORMATION CARDS
                ================================================= */}

                <div className="row g-3 mt-4">
                  {/* CARD 1 */}

                  <div className="col-md-4">
                    <div
                      className="h-100 p-4 rounded-4"
                      style={{
                        background: "#111827",
                        color: "#FFFFFF",
                      }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                        style={{
                          width: "42px",
                          height: "42px",
                          background: "rgba(37,99,235,0.18)",
                          color: "#93C5FD",
                        }}
                      >
                        <i className="fa-solid fa-graduation-cap"></i>
                      </div>

                      <h5 className="fw-bold mb-2">Academic Profile</h5>

                      <p
                        className="mb-0"
                        style={{
                          color: "#9CA3AF",
                          fontSize: "13px",
                          lineHeight: "1.7",
                        }}
                      >
                        View the student's subject, enrollment and SPI
                        information together in one profile.
                      </p>
                    </div>
                  </div>

                  {/* CARD 2 */}

                  <div className="col-md-4">
                    <div
                      className="h-100 p-4 rounded-4"
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E5E7EB",
                      }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                        style={{
                          width: "42px",
                          height: "42px",
                          background: "#EEF4FF",
                          color: "#2563EB",
                        }}
                      >
                        <i className="fa-solid fa-address-book"></i>
                      </div>

                      <h5
                        className="fw-bold mb-2"
                        style={{
                          color: "#111827",
                        }}
                      >
                        Contact Details
                      </h5>

                      <p
                        className="mb-0"
                        style={{
                          color: "#6B7280",
                          fontSize: "13px",
                          lineHeight: "1.7",
                        }}
                      >
                        Student contact information and address are available in
                        the profile above.
                      </p>
                    </div>
                  </div>

                  {/* CARD 3 */}

                  <div className="col-md-4">
                    <div
                      className="h-100 p-4 rounded-4"
                      style={{
                        background: brandGradient,
                        color: "#FFFFFF",
                      }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                        style={{
                          width: "42px",
                          height: "42px",
                          background: "rgba(255,255,255,0.14)",
                        }}
                      >
                        <i className="fa-solid fa-layer-group"></i>
                      </div>

                      <h5 className="fw-bold mb-2">Student Directory</h5>

                      <p
                        className="mb-0"
                        style={{
                          color: "rgba(255,255,255,0.75)",
                          fontSize: "13px",
                          lineHeight: "1.7",
                        }}
                      >
                        Return to the student directory to explore other
                        profiles and records.
                      </p>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Studentcruddetails;
