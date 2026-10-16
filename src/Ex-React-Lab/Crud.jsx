import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const apiurl = "https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata";

const emptyForm = {
  studentName: "",
  rollNo: "",
  subject: "",
  spi: "",
  phone: "",
  address: "",
  city: "",
  image: "",
};

function Crud() {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({ ...emptyForm });
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH STUDENTS
  const fetchStudents = () => {
    setLoading(true);
    setError("");

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load student records.");
        }
        return res.json();
      })
      .then((res) => {
        if (!Array.isArray(res)) {
          throw new Error("Invalid data received from API.");
        }
        setData(res);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong while loading students.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // FORM INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // OPEN ADD FORM
  const openAddForm = () => {
    setEditId(null);
    setFormData({ ...emptyForm });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // OPEN EDIT FORM
  const handleEdit = (student) => {
    setEditId(student.id);
    setFormData({
      studentName: student.studentName || "",
      rollNo: student.rollNo || "",
      subject: student.subject || "",
      spi: student.spi ?? "",
      phone: student.phone || "",
      address: student.address || "",
      city: student.city || "",
      image: student.image || "",
    });

    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // CLOSE FORM
  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData({ ...emptyForm });
    setError("");
  };

  // ADD / UPDATE STUDENT
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const name = formData.studentName.trim();
    const roll = formData.rollNo.trim();
    const subject = formData.subject.trim();
    const phone = formData.phone.trim();
    const spiValue = formData.spi;

    if (!name || !roll || !subject) {
      setError("Student name, roll number and subject are required.");
      return;
    }

    if (
      spiValue !== "" &&
      (!Number.isFinite(Number(spiValue)) ||
        Number(spiValue) < 0 ||
        Number(spiValue) > 10)
    ) {
      setError("SPI must be between 0 and 10.");
      return;
    }

    if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    const studentData = {
      ...formData,
      studentName: name,
      rollNo: roll,
      subject: subject,
      spi: spiValue === "" ? "" : Number(spiValue),
      phone: phone,
      address: formData.address.trim(),
      city: formData.city.trim(),
      image: formData.image.trim(),
    };

    setSaving(true);

    const isEditing = editId !== null;
    const url = isEditing ? apiurl + "/" + editId : apiurl;

    fetch(url, {
      method: isEditing ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(studentData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            isEditing
              ? "Unable to update student. Please try again."
              : "Unable to add student. Please try again."
          );
        }
        return res.json();
      })
      .then((student) => {
        if (isEditing) {
          setData((prev) =>
            prev.map((item) =>
              String(item.id) === String(editId) ? student : item
            )
          );
          setSuccess("Student updated successfully.");
        } else {
          setData((prev) => [...prev, student]);
          setSuccess("Student added successfully.");
        }

        setShowForm(false);
        setEditId(null);
        setFormData({ ...emptyForm });
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
      .catch((err) => {
        setError(err.message || "Something went wrong. Please try again.");
      })
      .finally(() => {
        setSaving(false);
      });
  };

  // OPEN DELETE CONFIRMATION MODAL
  const handleDelete = (id) => {
    const student = data.find((item) => String(item.id) === String(id));

    if (!student) return;

    setStudentToDelete(student);
    setError("");
    setSuccess("");
    setShowDeleteModal(true);
  };

  // CLOSE DELETE CONFIRMATION MODAL
  const closeDeleteModal = () => {
    if (deleteId !== null) return;

    setShowDeleteModal(false);
    setStudentToDelete(null);
  };

  // CONFIRM DELETE STUDENT
  const confirmDeleteStudent = () => {
    if (!studentToDelete || deleteId !== null) return;

    const id = studentToDelete.id;

    setDeleteId(id);
    setError("");
    setSuccess("");

    fetch(apiurl + "/" + id, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to delete student. Please try again.");
        }
        return res.json();
      })
      .then(() => {
        setData((prev) =>
          prev.filter((item) => String(item.id) !== String(id))
        );
        setSuccess("Student deleted successfully.");
        setShowDeleteModal(false);
        setStudentToDelete(null);
      })
      .catch((err) => {
        setError(err.message || "Unable to delete student.");
        setShowDeleteModal(false);
        setStudentToDelete(null);
      })
      .finally(() => {
        setDeleteId(null);
      });
  };

  return (
    <>
      <div style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
        {/* HERO */}
        <section className="bg-white border-bottom py-5">
          <div className="app-container">
            <div className="row align-items-center g-4">
              <div className="col-12 col-lg-7">
                <span className="gyg-pill gyg-pill-coral mb-3">
                  <i className="fa-solid fa-user-graduate"></i>
                  STUDENT MANAGEMENT
                </span>

                <h1
                  style={{
                    fontSize: "clamp(34px, 4.8vw, 56px)",
                    fontWeight: 800,
                    color: "var(--gyg-navy)",
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    marginBottom: "16px",
                  }}
                >
                  Student{" "}
                  <span style={{ color: "var(--gyg-coral)" }}>
                    Directory.
                  </span>
                </h1>

                <p
                  style={{
                    fontSize: "16px",
                    color: "var(--gyg-text-secondary)",
                    lineHeight: 1.7,
                    maxWidth: "540px",
                    margin: 0,
                  }}
                >
                  View, add, edit and manage student records from one simple
                  workspace with live MockAPI connectivity.
                </p>
              </div>

              <div className="col-12 col-lg-5">
                <div
                  className="p-4 rounded-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #1a2b49 0%, #294472 100%)",
                    color: "#ffffff",
                    boxShadow: "0 14px 36px rgba(26, 43, 73, 0.12)",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 800,
                          letterSpacing: "0.1em",
                          color: "#a6b2c4",
                        }}
                      >
                        STUDENT RECORDS
                      </span>
                      <h4
                        style={{
                          color: "#ffffff",
                          fontWeight: 800,
                          margin: "4px 0 0",
                        }}
                      >
                        Manage Everything
                      </h4>
                    </div>

                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: "44px",
                        height: "44px",
                        background: "rgba(255, 85, 51, 0.2)",
                        color: "var(--gyg-coral)",
                      }}
                    >
                      <i className="fa-solid fa-users"></i>
                    </div>
                  </div>

                  <div className="row g-2 mt-2">
                    <div className="col-6">
                      <div
                        className="p-3 rounded-3"
                        style={{ background: "rgba(255, 255, 255, 0.08)" }}
                      >
                        <small
                          style={{
                            color: "#a6b2c4",
                            fontSize: "11px",
                            fontWeight: 700,
                          }}
                        >
                          STUDENTS
                        </small>
                        <h3
                          style={{
                            color: "#ffffff",
                            fontWeight: 800,
                            margin: "2px 0 0",
                          }}
                        >
                          {data.length}
                        </h3>
                      </div>
                    </div>

                    <div className="col-6">
                      <div
                        className="p-3 rounded-3"
                        style={{ background: "rgba(255, 255, 255, 0.08)" }}
                      >
                        <small
                          style={{
                            color: "#a6b2c4",
                            fontSize: "11px",
                            fontWeight: 700,
                          }}
                        >
                          API STATUS
                        </small>
                        <div
                          style={{
                            color: "var(--gyg-coral)",
                            fontWeight: 700,
                            fontSize: "15px",
                            marginTop: "2px",
                          }}
                        >
                          {loading
                            ? "Loading..."
                            : error
                              ? "Check API"
                              : "Active"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="bg-white border-bottom py-3">
          <div className="app-container">
            <div className="row g-2 text-center">
              <div className="col-6 col-md-3">
                <div className="p-3">
                  <div
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: "var(--gyg-coral)",
                    }}
                  >
                    {data.length}
                  </div>
                  <small
                    style={{
                      color: "var(--gyg-text-secondary)",
                      fontWeight: 600,
                    }}
                  >
                    Total Students
                  </small>
                </div>
              </div>

              <div className="col-6 col-md-3">
                <div className="p-3">
                  <div
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                    }}
                  >
                    API
                  </div>
                  <small
                    style={{
                      color: "var(--gyg-text-secondary)",
                      fontWeight: 600,
                    }}
                  >
                    Dynamic Data
                  </small>
                </div>
              </div>

              <div className="col-6 col-md-3">
                <div className="p-3">
                  <div
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                    }}
                  >
                    08
                  </div>
                  <small
                    style={{
                      color: "var(--gyg-text-secondary)",
                      fontWeight: 600,
                    }}
                  >
                    Data Fields
                  </small>
                </div>
              </div>

              <div className="col-6 col-md-3">
                <div className="p-3">
                  <div
                    style={{
                      fontSize: "24px",
                      fontWeight: 800,
                      color: "var(--gyg-navy)",
                    }}
                  >
                    CRUD
                  </div>
                  <small
                    style={{
                      color: "var(--gyg-text-secondary)",
                      fontWeight: 600,
                    }}
                  >
                    Manage Records
                  </small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NOTIFICATIONS */}
        <div className="app-container mt-4">
          {success && (
            <div
              className="alert alert-success alert-dismissible fade show rounded-3"
              role="alert"
            >
              <i className="fa-solid fa-circle-check me-2"></i>
              {success}
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setSuccess("")}
              ></button>
            </div>
          )}

          {error && (
            <div className="alert alert-danger rounded-3" role="alert">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                <span>
                  <i className="fa-solid fa-triangle-exclamation me-2"></i>
                  {error}
                </span>
                {!loading && (
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={fetchStudents}
                  >
                    <i className="fa-solid fa-rotate-right me-1"></i>
                    Reload Records
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ADD / EDIT FORM */}
        {showForm && (
          <section className="py-4">
            <div className="app-container">
              <div className="row justify-content-center">
                <div className="col-12 col-lg-9 col-xl-8">
                  <div className="gyg-card p-4 p-md-5">
                    <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
                      <div>
                        <span className="gyg-pill gyg-pill-coral mb-2">
                          {editId !== null ? "UPDATE RECORD" : "NEW RECORD"}
                        </span>
                        <h3
                          style={{
                            fontSize: "24px",
                            fontWeight: 800,
                            color: "var(--gyg-navy)",
                            margin: "4px 0",
                          }}
                        >
                          {editId !== null
                            ? "Edit Student Record"
                            : "Add New Student"}
                        </h3>
                        <p
                          style={{
                            color: "var(--gyg-text-secondary)",
                            fontSize: "14px",
                            margin: 0,
                          }}
                        >
                          Enter the student information below.
                        </p>
                      </div>

                      <button
                        type="button"
                        className="btn rounded-circle d-flex align-items-center justify-content-center"
                        style={{
                          width: "36px",
                          height: "36px",
                          background: "var(--gyg-surface-subtle, #f1f4f8)",
                          border: "1px solid var(--gyg-border)",
                          color: "var(--gyg-navy)",
                        }}
                        onClick={closeForm}
                        disabled={saving}
                        aria-label="Close form"
                      >
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                      <div className="row g-3">
                        <div className="col-12 col-md-6">
                          <label className="gyg-label">Student Name *</label>
                          <input
                            type="text"
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. John Doe"
                            maxLength={100}
                            required
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="gyg-label">Roll No *</label>
                          <input
                            type="text"
                            name="rollNo"
                            value={formData.rollNo}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. CS-101"
                            maxLength={30}
                            required
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="gyg-label">Subject *</label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. Computer Science"
                            maxLength={100}
                            required
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="gyg-label">SPI (Grade 0 - 10)</label>
                          <input
                            type="number"
                            name="spi"
                            value={formData.spi}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. 8.75"
                            min="0"
                            max="10"
                            step="0.01"
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="gyg-label">Phone Number</label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. +1 234 567 890"
                            maxLength={20}
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="gyg-label">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. New York"
                            maxLength={100}
                          />
                        </div>

                        <div className="col-12">
                          <label className="gyg-label">Address</label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="e.g. 123 Campus Way"
                            maxLength={250}
                          />
                        </div>

                        <div className="col-12">
                          <label className="gyg-label">Image URL</label>
                          <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="gyg-input"
                            placeholder="https://images.unsplash.com/photo-..."
                          />
                        </div>
                      </div>

                      <div className="d-flex flex-wrap gap-2 mt-4 pt-2">
                        <button
                          type="submit"
                          className="gyg-btn-primary"
                          disabled={saving}
                        >
                          {saving ? (
                            <>
                              <span className="spinner-border spinner-border-sm"></span>
                              {editId !== null ? "Updating..." : "Saving..."}
                            </>
                          ) : (
                            <>
                              <i
                                className={`fa-solid ${
                                  editId !== null ? "fa-floppy-disk" : "fa-plus"
                                }`}
                              ></i>
                              {editId !== null
                                ? "Update Student"
                                : "Save Student"}
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          className="gyg-btn-outline"
                          onClick={closeForm}
                          disabled={saving}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* STUDENT LIST */}
        <section className="py-5">
          <div className="app-container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
              <div>
                <span className="gyg-section-kicker">DATABASE RECORDS</span>
                <h2 className="gyg-section-title">Student Directory</h2>
                <p className="gyg-section-desc">
                  Browse, edit, update or delete student records in real time.
                </p>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  type="button"
                  className="gyg-btn-primary"
                  onClick={showForm ? closeForm : openAddForm}
                  disabled={saving}
                >
                  <i
                    className={`fa-solid ${
                      showForm ? "fa-xmark" : "fa-plus"
                    }`}
                  ></i>
                  {showForm ? "Close Form" : "Add Student"}
                </button>

                <span
                  className="gyg-pill gyg-pill-neutral"
                  style={{ padding: "8px 14px" }}
                >
                  <i
                    className="fa-solid fa-circle text-success me-1"
                    style={{ fontSize: "8px" }}
                  ></i>
                  {data.length} Records
                </span>
              </div>
            </div>

            {/* LOADING */}
            {loading && (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-primary"
                  style={{ width: "2.5rem", height: "2.5rem" }}
                ></div>
                <p className="text-muted mt-3">Loading student records...</p>
              </div>
            )}

            {/* EMPTY STATE */}
            {!loading && !error && data.length === 0 && (
              <div className="gyg-card text-center p-5">
                <i className="fa-solid fa-user-slash fs-1 text-muted mb-3"></i>
                <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>
                  No Students Found
                </h4>
                <p className="text-secondary mb-4">
                  Add your first student record to get started.
                </p>
                <div>
                  <button
                    type="button"
                    className="gyg-btn-primary"
                    onClick={openAddForm}
                  >
                    <i className="fa-solid fa-plus"></i>
                    Add Student
                  </button>
                </div>
              </div>
            )}

            {/* STUDENT CARDS */}
            {!loading && data.length > 0 && (
              <div className="row g-4">
                {data.map((stu, index) => (
                  <div
                    className="col-12 col-sm-6 col-lg-4 col-xl-3"
                    key={stu.id}
                  >
                    <div className="gyg-activity-card">
                      <div
                        className="position-relative"
                        style={{ height: "210px", background: "#f1f4f8" }}
                      >
                        <img
                          src={
                            stu.image ||
                            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60"
                          }
                          alt={stu.studentName || "Student"}
                          className="w-100 h-100"
                          style={{ objectFit: "cover" }}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60";
                          }}
                        />

                        <span
                          className="gyg-pill gyg-pill-neutral position-absolute top-0 start-0 m-3"
                          style={{
                            background: "rgba(255, 255, 255, 0.92)",
                            fontSize: "10px",
                          }}
                        >
                          #{String(index + 1).padStart(2, "0")}
                        </span>

                        {stu.city && (
                          <span
                            className="gyg-pill gyg-pill-neutral position-absolute bottom-0 start-0 m-3"
                            style={{
                              background: "rgba(255, 255, 255, 0.92)",
                              fontSize: "10.5px",
                            }}
                          >
                            <i className="fa-solid fa-location-dot text-danger me-1"></i>
                            {stu.city}
                          </span>
                        )}
                      </div>

                      <div className="p-3 d-flex flex-column flex-grow-1">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span
                            className="gyg-pill gyg-pill-coral py-0 px-2"
                            style={{ fontSize: "10.5px" }}
                          >
                            {stu.subject || "Student"}
                          </span>

                          <div className="gyg-rating">
                            <i className="fa-solid fa-star"></i>
                            <span>
                              {stu.spi !== "" && stu.spi != null
                                ? stu.spi
                                : "N/A"}
                            </span>
                            <span className="gyg-rating-count">SPI</span>
                          </div>
                        </div>

                        <h5
                          style={{
                            fontWeight: 700,
                            fontSize: "16px",
                            color: "var(--gyg-navy)",
                            marginBottom: "12px",
                          }}
                          className="text-truncate"
                          title={stu.studentName}
                        >
                          {stu.studentName || "Unnamed Student"}
                        </h5>

                        <div className="mb-3" style={{ fontSize: "13px" }}>
                          <div
                            className="d-flex justify-content-between py-1 border-bottom"
                            style={{ borderColor: "var(--gyg-border-subtle)" }}
                          >
                            <span style={{ color: "var(--gyg-text-muted)" }}>
                              Roll No
                            </span>
                            <strong style={{ color: "var(--gyg-navy)" }}>
                              {stu.rollNo || "-"}
                            </strong>
                          </div>
                          <div
                            className="d-flex justify-content-between py-1"
                            style={{ borderColor: "var(--gyg-border-subtle)" }}
                          >
                            <span style={{ color: "var(--gyg-text-muted)" }}>
                              Phone
                            </span>
                            <span
                              style={{
                                color: "var(--gyg-navy)",
                                fontWeight: 500,
                              }}
                            >
                              {stu.phone || "-"}
                            </span>
                          </div>
                        </div>

                        <div
                          className="d-flex align-items-center gap-2 mt-auto pt-2 border-top"
                          style={{ borderColor: "var(--gyg-border-subtle)" }}
                        >
                          <Link
                            to={"/StudentDetails/" + stu.id}
                            className="gyg-btn-primary flex-grow-1"
                            style={{ padding: "7px 12px", fontSize: "12.5px" }}
                          >
                            <i className="fa-solid fa-eye"></i> Details
                          </Link>

                          <button
                            type="button"
                            className="gyg-btn-outline"
                            style={{
                              padding: "7px 10px",
                              fontSize: "12.5px",
                            }}
                            onClick={() => handleEdit(stu)}
                            disabled={saving || deleteId !== null}
                            title="Edit student"
                            aria-label={"Edit " + (stu.studentName || "student")}
                          >
                            <i className="fa-solid fa-pen-to-square"></i>
                          </button>

                          <button
                            type="button"
                            className="gyg-btn-outline"
                            style={{
                              padding: "7px 10px",
                              fontSize: "12.5px",
                              color: "#dc2626",
                            }}
                            onClick={() => handleDelete(stu.id)}
                            disabled={deleteId !== null || saving}
                            title="Delete student"
                            aria-label={
                              "Delete " + (stu.studentName || "student")
                            }
                          >
                            {String(deleteId) === String(stu.id) ? (
                              <span className="spinner-border spinner-border-sm"></span>
                            ) : (
                              <i className="fa-regular fa-trash-can"></i>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && data.length > 0 && (
              <div className="text-center mt-5">
                <button
                  type="button"
                  className="gyg-btn-outline"
                  onClick={fetchStudents}
                  disabled={loading || deleteId !== null || saving}
                >
                  <i className="fa-solid fa-rotate-right"></i>
                  Refresh Records
                </button>
              </div>
            )}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section
          className="py-5"
          style={{
            background: "var(--gyg-navy, #1a2b49)",
            color: "#ffffff",
          }}
        >
          <div className="app-container text-center">
            <span
              className="gyg-pill gyg-pill-coral mb-3"
              style={{ background: "rgba(255, 85, 51, 0.2)" }}
            >
              STUDENT MANAGEMENT
            </span>

            <h2
              style={{
                fontSize: "clamp(26px, 3.6vw, 42px)",
                fontWeight: 800,
                color: "#ffffff",
                letterSpacing: "-0.03em",
              }}
            >
              Keep your data{" "}
              <span style={{ color: "var(--gyg-coral)" }}>organized.</span>
            </h2>

            <p
              style={{
                color: "#c3cedd",
                maxWidth: "560px",
                margin: "12px auto 24px",
                lineHeight: 1.7,
                fontSize: "15px",
              }}
            >
              Add student records, explore details and keep your information
              accessible in one place.
            </p>

            <button
              type="button"
              className="gyg-btn-primary"
              onClick={() => {
                openAddForm();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              disabled={saving}
            >
              <i className="fa-solid fa-plus"></i>
              Add New Student
            </button>
          </div>
        </section>
      </div>

      {/* CUSTOM DELETE CONFIRMATION MODAL */}
      {showDeleteModal && studentToDelete && (
        <div
          className="crud-delete-overlay"
          onClick={closeDeleteModal}
          role="presentation"
        >
          <div
            className="crud-delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crud-delete-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="crud-delete-close"
              onClick={closeDeleteModal}
              disabled={deleteId !== null}
              aria-label="Close delete confirmation"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="crud-delete-icon">
              <i className="fa-regular fa-trash-can"></i>
            </div>

            <h3 id="crud-delete-title">Delete Student?</h3>

            <p className="crud-delete-message">
              Are you sure you want to delete{" "}
              <strong>{studentToDelete.studentName || "this student"}</strong>?
              This action cannot be undone.
            </p>

            <div className="crud-delete-actions">
              <button
                type="button"
                className="crud-delete-cancel"
                onClick={closeDeleteModal}
                disabled={deleteId !== null}
              >
                Cancel
              </button>

              <button
                type="button"
                className="crud-delete-confirm"
                onClick={confirmDeleteStudent}
                disabled={deleteId !== null}
              >
                {deleteId !== null ? (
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
        .crud-delete-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(15, 23, 42, 0.58);
          backdrop-filter: blur(5px);
          animation: crudFadeIn 0.2s ease;
        }

        .crud-delete-modal {
          position: relative;
          width: 100%;
          max-width: 440px;
          padding: 34px 30px 28px;
          border-radius: 20px;
          background: #ffffff;
          text-align: center;
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.25);
          animation: crudModalIn 0.25s ease;
        }

        .crud-delete-close {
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

        .crud-delete-close:hover:not(:disabled) {
          background: #e2e8f0;
          color: #0f172a;
        }

        .crud-delete-close:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .crud-delete-icon {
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

        .crud-delete-modal h3 {
          margin: 0 0 12px;
          color: #1a2b49;
          font-size: 24px;
          font-weight: 800;
        }

        .crud-delete-message {
          margin: 0 auto 26px;
          max-width: 340px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          overflow-wrap: anywhere;
        }

        .crud-delete-message strong {
          color: #1a2b49;
        }

        .crud-delete-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
        }

        .crud-delete-cancel,
        .crud-delete-confirm {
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

        .crud-delete-cancel {
          flex: 1;
          border: 1px solid #dbe2ea;
          background: #ffffff;
          color: #334155;
        }

        .crud-delete-cancel:hover:not(:disabled) {
          background: #f1f5f9;
        }

        .crud-delete-confirm {
          flex: 1;
          border: 1px solid #dc2626;
          background: #dc2626;
          color: #ffffff;
        }

        .crud-delete-confirm:hover:not(:disabled) {
          border-color: #b91c1c;
          background: #b91c1c;
          box-shadow: 0 5px 14px rgba(220, 38, 38, 0.2);
        }

        .crud-delete-cancel:disabled,
        .crud-delete-confirm:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        @keyframes crudFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes crudModalIn {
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
          .crud-delete-modal {
            padding: 32px 20px 22px;
            border-radius: 16px;
          }

          .crud-delete-modal h3 {
            font-size: 21px;
          }

          .crud-delete-actions {
            flex-direction: column-reverse;
          }

          .crud-delete-cancel,
          .crud-delete-confirm {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}

export default Crud;
