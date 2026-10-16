import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function Studentcruddetails() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();

  const apiurl =
    "https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata/" + id;

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) throw new Error("Student not found.");
        return res.json();
      })
      .then((res) => {
        setData([res]);
      })
      .catch((err) => {
        console.log(err);
        setError("Unable to load student details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [apiurl]);

  // OPEN DELETE CONFIRMATION MODAL
  const handleDelete = () => {
    if (!data.length || deleting) return;
    setShowDeleteModal(true);
  };

  // CLOSE DELETE CONFIRMATION MODAL
  const closeDeleteModal = () => {
    if (deleting) return;
    setShowDeleteModal(false);
  };

  // CONFIRM DELETE STUDENT
  const confirmDelete = () => {
    if (deleting) return;

    setDeleting(true);
    setError("");

    fetch(apiurl, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to delete student. Please try again.");
        }
        return res.json();
      })
      .then(() => {
        setShowDeleteModal(false);
        navigate("/Crud");
      })
      .catch((err) => {
        console.log(err);
        setError(err.message || "Unable to delete student.");
        setShowDeleteModal(false);
      })
      .finally(() => {
        setDeleting(false);
      });
  };

  return (
    <>
      <div
        style={{
          background: "var(--gyg-bg, #f7f9fc)",
          minHeight: "100vh",
          padding: "40px 0 70px",
        }}
      >
        <div className="app-container">
          {/* TOP BREADCRUMB BAR */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div
              className="d-flex align-items-center gap-2"
              style={{
                fontSize: "13px",
                color: "var(--gyg-text-secondary)",
              }}
            >
              <Link
                to="/"
                style={{ color: "var(--gyg-navy)", fontWeight: 600 }}
              >
                Home
              </Link>

              <i
                className="fa-solid fa-chevron-right"
                style={{
                  fontSize: "10px",
                  color: "var(--gyg-text-muted)",
                }}
              ></i>

              <Link
                to="/Crud"
                style={{ color: "var(--gyg-navy)", fontWeight: 600 }}
              >
                Student Directory
              </Link>

              <i
                className="fa-solid fa-chevron-right"
                style={{
                  fontSize: "10px",
                  color: "var(--gyg-text-muted)",
                }}
              ></i>

              <span style={{ color: "var(--gyg-coral)", fontWeight: 700 }}>
                Student Details
              </span>
            </div>

            <Link
              to="/Crud"
              className="gyg-btn-outline"
              style={{ padding: "8px 16px", fontSize: "13px" }}
            >
              <i className="fa-solid fa-arrow-left"></i>
              Back to Directory
            </Link>
          </div>

          {/* LOADING STATE */}
          {loading && (
            <div className="gyg-card text-center py-5">
              <div
                className="spinner-border text-primary"
                style={{ width: "2.5rem", height: "2.5rem" }}
              ></div>
              <p className="text-muted mt-3">Loading student profile...</p>
            </div>
          )}

          {/* ERROR STATE */}
          {!loading && error && (
            <div className="alert alert-danger rounded-3 p-4">
              <h5>
                <i className="fa-solid fa-triangle-exclamation me-2"></i>
                {error}
              </h5>

              <Link to="/Crud" className="gyg-btn-outline mt-3">
                Back to Directory
              </Link>
            </div>
          )}

          {/* MAIN CONTENT */}
          {!loading &&
            !error &&
            data.map((stu) => (
              <div
                className="gyg-card overflow-hidden"
                key={stu.id}
                style={{ borderRadius: "24px" }}
              >
                <div className="row g-0">
                  {/* LEFT COLUMN: PORTRAIT SHOWCASE */}
                  <div className="col-12 col-lg-5">
                    <div
                      className="position-relative h-100"
                      style={{
                        minHeight: "440px",
                        background: "var(--gyg-navy, #1a2b49)",
                      }}
                    >
                      <img
                        src={
                          stu.image ||
                          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80"
                        }
                        alt={stu.studentName || "Student"}
                        className="w-100 h-100"
                        style={{
                          objectFit: "cover",
                          display: "block",
                          minHeight: "440px",
                        }}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80";
                        }}
                      />

                      {/* GRADIENT OVERLAY */}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(to top, rgba(26,43,73,0.92) 0%, rgba(26,43,73,0.15) 50%, rgba(26,43,73,0.3) 100%)",
                        }}
                      />

                      {/* TOP BADGES */}
                      <div className="position-absolute top-0 start-0 m-3 d-flex gap-2">
                        <span
                          className="gyg-pill gyg-pill-coral"
                          style={{ background: "rgba(255,255,255,0.95)" }}
                        >
                          <i className="fa-solid fa-id-card"></i>
                          PROFILE
                        </span>

                        <span
                          className="gyg-pill gyg-pill-teal"
                          style={{ background: "rgba(255,255,255,0.95)" }}
                        >
                          <i className="fa-solid fa-circle-check"></i>
                          VERIFIED
                        </span>
                      </div>

                      {/* BOTTOM IMAGE INFO */}
                      <div className="position-absolute bottom-0 start-0 end-0 p-4 text-white">
                        {stu.city && (
                          <span
                            className="gyg-pill gyg-pill-neutral mb-2"
                            style={{
                              background: "rgba(255,255,255,0.2)",
                              color: "#ffffff",
                            }}
                          >
                            <i className="fa-solid fa-location-dot me-1"></i>
                            {stu.city}
                          </span>
                        )}

                        <h2
                          style={{
                            fontSize: "clamp(24px, 3.2vw, 36px)",
                            fontWeight: 800,
                            color: "#ffffff",
                            letterSpacing: "-0.03em",
                            margin: "6px 0 4px",
                          }}
                        >
                          {stu.studentName || "Unnamed Student"}
                        </h2>

                        <div style={{ color: "#d2dbe8", fontSize: "14px" }}>
                          <span>Roll No. {stu.rollNo || "-"}</span>
                          <span className="mx-2">•</span>
                          <span>{stu.subject || "Student"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: ACADEMIC DETAILS */}
                  <div className="col-12 col-lg-7">
                    <div className="p-4 p-md-5 d-flex flex-column h-100">
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
                        <div>
                          <span className="gyg-section-kicker">
                            PROFILE OVERVIEW
                          </span>

                          <h3
                            style={{
                              fontSize: "24px",
                              fontWeight: 800,
                              color: "var(--gyg-navy)",
                              margin: 0,
                            }}
                          >
                            Student Information
                          </h3>
                        </div>

                        <div
                          className="gyg-rating"
                          style={{
                            fontSize: "15px",
                            background: "var(--gyg-surface-subtle)",
                            padding: "6px 14px",
                            borderRadius: "9999px",
                          }}
                        >
                          <i className="fa-solid fa-star"></i>

                          <strong style={{ color: "var(--gyg-navy)" }}>
                            {stu.spi !== "" && stu.spi != null
                              ? stu.spi
                              : "N/A"}
                          </strong>

                          <span className="gyg-rating-count">SPI Score</span>
                        </div>
                      </div>

                      {/* INFORMATION DETAILS GRID */}
                      <div className="row g-3 mb-4">
                        <div className="col-12 col-sm-6">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              FULL NAME
                            </small>

                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: "15px",
                                color: "var(--gyg-navy)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.studentName || "-"}
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-sm-6">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              ROLL NUMBER
                            </small>

                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: "15px",
                                color: "var(--gyg-navy)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.rollNo || "-"}
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-sm-6">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              ACADEMIC SUBJECT
                            </small>

                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: "15px",
                                color: "var(--gyg-navy)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.subject || "-"}
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-sm-6">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              GRADE / SPI
                            </small>

                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: "15px",
                                color: "var(--gyg-coral)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.spi !== "" && stu.spi != null
                                ? `${stu.spi} / 10.0`
                                : "-"}
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-sm-6">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              PHONE NUMBER
                            </small>

                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: "15px",
                                color: "var(--gyg-navy)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.phone || "-"}
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-sm-6">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              CITY
                            </small>

                            <div
                              style={{
                                fontWeight: 700,
                                fontSize: "15px",
                                color: "var(--gyg-navy)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.city || "-"}
                            </div>
                          </div>
                        </div>

                        <div className="col-12">
                          <div
                            className="p-3 rounded-3"
                            style={{
                              background:
                                "var(--gyg-surface-subtle, #f1f4f8)",
                            }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11.5px",
                                fontWeight: 700,
                              }}
                            >
                              RESIDENTIAL ADDRESS
                            </small>

                            <div
                              style={{
                                fontWeight: 600,
                                fontSize: "14.5px",
                                color: "var(--gyg-navy)",
                                marginTop: "2px",
                              }}
                            >
                              {stu.address || "-"}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* ACTION TOOLBAR */}
                      <div
                        className="mt-auto pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3"
                        style={{ borderColor: "var(--gyg-border)" }}
                      >
                        <Link to="/Crud" className="gyg-btn-outline">
                          <i className="fa-solid fa-arrow-left"></i>
                          Back to Students
                        </Link>

                        <button
                          type="button"
                          onClick={handleDelete}
                          className="btn d-inline-flex align-items-center gap-2"
                          disabled={deleting}
                          style={{
                            background: "#fff1f1",
                            color: "#dc2626",
                            border: "1px solid #fecaca",
                            borderRadius: "9999px",
                            fontWeight: 700,
                            fontSize: "14px",
                            padding: "10px 20px",
                            opacity: deleting ? 0.65 : 1,
                            cursor: deleting ? "not-allowed" : "pointer",
                          }}
                        >
                          <i className="fa-regular fa-trash-can"></i>
                          Delete Student
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* CUSTOM DELETE CONFIRMATION MODAL */}
      {showDeleteModal && (
        <div
          className="student-detail-delete-overlay"
          onClick={closeDeleteModal}
          role="presentation"
        >
          <div
            className="student-detail-delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-detail-delete-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="student-detail-delete-close"
              onClick={closeDeleteModal}
              disabled={deleting}
              aria-label="Close delete confirmation"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="student-detail-delete-icon">
              <i className="fa-regular fa-trash-can"></i>
            </div>

            <h3 id="student-detail-delete-title">Delete Student?</h3>

            <p className="student-detail-delete-message">
              Are you sure you want to delete{" "}
              <strong>{data[0]?.studentName || "this student"}</strong>? This
              action cannot be undone.
            </p>

            <div className="student-detail-delete-actions">
              <button
                type="button"
                className="student-detail-delete-cancel"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="student-detail-delete-confirm"
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <span className="spinner-border spinner-border-sm"></span>
                    Deleting...
                  </>
                ) : (
                  <>
                    <i className="fa-regular fa-trash-can"></i>
                    Delete Student
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE MODAL STYLES */}
      <style>{`
        .student-detail-delete-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.58);
          backdrop-filter: blur(5px);
          animation: studentDetailFadeIn 0.2s ease;
        }

        .student-detail-delete-modal {
          position: relative;
          width: 100%;
          max-width: 440px;
          padding: 34px 30px 28px;
          border-radius: 20px;
          background: #ffffff;
          text-align: center;
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.25);
          animation: studentDetailModalIn 0.25s ease;
        }

        .student-detail-delete-close {
          position: absolute;
          top: 15px;
          right: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          padding: 0;
          border: 1px solid #e5e7eb;
          border-radius: 50%;
          background: #f8fafc;
          color: #475569;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .student-detail-delete-close:hover:not(:disabled) {
          background: #e2e8f0;
          color: #0f172a;
        }

        .student-detail-delete-close:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .student-detail-delete-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 66px;
          height: 66px;
          margin: 0 auto 18px;
          border-radius: 50%;
          background: #fff1f2;
          color: #dc2626;
          font-size: 27px;
        }

        .student-detail-delete-modal h3 {
          margin: 0 0 12px;
          color: #1a2b49;
          font-size: 24px;
          font-weight: 800;
        }

        .student-detail-delete-message {
          margin: 0 auto 26px;
          max-width: 340px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .student-detail-delete-message strong {
          color: #1a2b49;
        }

        .student-detail-delete-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
        }

        .student-detail-delete-cancel,
        .student-detail-delete-confirm {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 44px;
          padding: 11px 18px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .student-detail-delete-cancel {
          flex: 1;
          border: 1px solid #dbe2ea;
          background: #ffffff;
          color: #334155;
        }

        .student-detail-delete-cancel:hover:not(:disabled) {
          background: #f1f5f9;
        }

        .student-detail-delete-confirm {
          flex: 1;
          border: 1px solid #dc2626;
          background: #dc2626;
          color: #ffffff;
        }

        .student-detail-delete-confirm:hover:not(:disabled) {
          border-color: #b91c1c;
          background: #b91c1c;
          box-shadow: 0 5px 14px rgba(220, 38, 38, 0.2);
        }

        .student-detail-delete-cancel:disabled,
        .student-detail-delete-confirm:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        @keyframes studentDetailFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes studentDetailModalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 480px) {
          .student-detail-delete-modal {
            padding: 32px 20px 22px;
            border-radius: 16px;
          }

          .student-detail-delete-modal h3 {
            font-size: 21px;
          }

          .student-detail-delete-actions {
            flex-direction: column-reverse;
          }

          .student-detail-delete-cancel,
          .student-detail-delete-confirm {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}

export default Studentcruddetails;
