
import React, { useEffect, useState } from "react";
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

  // DELETE STUDENT
  const handleDelete = (id) => {
    const student = data.find((item) => String(item.id) === String(id));

    if (!student) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete " +
        (student.studentName || "this student") +
        "?"
    );

    if (!confirmed) return;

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
      })
      .catch((err) => {
        setError(err.message || "Unable to delete student.");
      })
      .finally(() => {
        setDeleteId(null);
      });
  };

  return (
    <div className="bg-light min-vh-100">
      {/* HERO */}
      <section className="bg-white border-bottom">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7">
              <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">
                STUDENT MANAGEMENT
              </span>

              <h1 className="display-3 fw-bold mb-3">
                Student
                <br />
                <span className="text-primary">Directory</span>
              </h1>

              <p className="lead text-secondary mb-0">
                View, add, edit and manage student records from one simple
                workspace.
              </p>
            </div>

            <div className="col-12 col-lg-5">
              <div className="card bg-dark text-white border-0 shadow">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <small className="text-secondary">STUDENT RECORDS</small>
                      <h3 className="fw-bold mt-2 mb-0">Manage Everything</h3>
                    </div>

                    <div className="bg-primary rounded-circle p-3">
                      <i className="fa-solid fa-users"></i>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-6">
                      <div className="bg-secondary bg-opacity-25 rounded p-3">
                        <small className="text-secondary">STUDENTS</small>
                        <h3 className="fw-bold mb-0 mt-1">{data.length}</h3>
                      </div>
                    </div>

                    <div className="col-6">
                      <div className="bg-secondary bg-opacity-25 rounded p-3">
                        <small className="text-secondary">STATUS</small>
                        <div className="text-info fw-semibold mt-2">
                          {loading ? "Loading..." : error ? "Check API" : "Active"}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary bg-opacity-25 rounded p-3 mt-3">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-25 rounded-circle p-2">
                        <i className="fa-solid fa-database text-info"></i>
                      </div>
                      <div>
                        <div className="fw-semibold">Student API</div>
                        <small className="text-secondary">
                          Live student records
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white border-bottom">
        <div className="container">
          <div className="row">
            <div className="col-6 col-md-3">
              <div className="p-4 text-center">
                <h2 className="fw-bold text-primary mb-1">{data.length}</h2>
                <small className="text-secondary">Total Students</small>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-4 text-center">
                <h2 className="fw-bold mb-1">API</h2>
                <small className="text-secondary">Dynamic Data</small>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-4 text-center">
                <h2 className="fw-bold mb-1">08</h2>
                <small className="text-secondary">Data Fields</small>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="p-4 text-center">
                <h2 className="fw-bold mb-1">CRUD</h2>
                <small className="text-secondary">Manage Records</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOTIFICATIONS */}
      <div className="container mt-4">
        {success && (
          <div
            className="alert alert-success alert-dismissible fade show"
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
          <div className="alert alert-danger" role="alert">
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
        <section className="py-4 bg-white">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-9 col-xl-8">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4 p-md-5">
                    <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
                      <div>
                        <span className="text-primary fw-bold small">
                          {editId !== null ? "UPDATE RECORD" : "NEW RECORD"}
                        </span>
                        <h3 className="fw-bold mt-2 mb-1">
                          {editId !== null ? "Edit Student" : "Add Student"}
                        </h3>
                        <p className="text-secondary mb-0">
                          Enter the student information below.
                        </p>
                      </div>

                      <button
                        type="button"
                        className="btn btn-light border rounded-circle"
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
                          <label className="form-label fw-semibold">
                            Student Name *
                          </label>
                          <input
                            type="text"
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter student name"
                            maxLength={100}
                            required
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Roll No *
                          </label>
                          <input
                            type="text"
                            name="rollNo"
                            value={formData.rollNo}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter roll number"
                            maxLength={30}
                            required
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Subject *
                          </label>
                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter subject"
                            maxLength={100}
                            required
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">SPI</label>
                          <input
                            type="number"
                            name="spi"
                            value={formData.spi}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="0 to 10"
                            min="0"
                            max="10"
                            step="0.01"
                          />
                          <small className="text-secondary">
                            Enter a value between 0 and 10.
                          </small>
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter phone number"
                            maxLength={20}
                          />
                        </div>

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter city"
                            maxLength={100}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Address
                          </label>
                          <input
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter address"
                            maxLength={250}
                          />
                        </div>

                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Image URL
                          </label>
                          <input
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="https://example.com/image.jpg"
                          />
                        </div>
                      </div>

                      <div className="d-grid d-sm-flex gap-2 mt-4">
                        <button
                          type="submit"
                          className="btn btn-primary px-4"
                          disabled={saving}
                        >
                          {saving ? (
                            <>
                              <span
                                className="spinner-border spinner-border-sm me-2"
                                role="status"
                              ></span>
                              {editId !== null ? "Updating..." : "Saving..."}
                            </>
                          ) : (
                            <>
                              <i
                                className={`fa-solid ${
                                  editId !== null ? "fa-floppy-disk" : "fa-plus"
                                } me-2`}
                              ></i>
                              {editId !== null ? "Update Student" : "Save Student"}
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-secondary px-4"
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
          </div>
        </section>
      )}

      {/* STUDENT LIST */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center mb-4">
            <div className="col-12 col-md-8">
              <span className="text-primary fw-bold small">YOUR RECORDS</span>
              <h2 className="display-6 fw-bold mt-2 mb-2">Student List</h2>
              <p className="text-secondary mb-0">
                View, edit, update or delete student records.
              </p>
            </div>

            <div className="col-12 col-md-4 mt-3 mt-md-0">
              <div className="d-flex flex-column align-items-stretch align-items-md-end gap-2">
                <button
                  type="button"
                  className="btn btn-primary px-4"
                  onClick={showForm ? closeForm : openAddForm}
                  disabled={saving}
                >
                  <i
                    className={`fa-solid ${
                      showForm ? "fa-xmark" : "fa-plus"
                    } me-2`}
                  ></i>
                  {showForm ? "Close Form" : "Add Student"}
                </button>

                <span className="badge bg-white text-dark border px-3 py-2">
                  <i className="fa-solid fa-circle text-success me-2"></i>
                  {data.length} Records Available
                </span>
              </div>
            </div>
          </div>

          {/* LOADING */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-secondary mt-3 mb-0">
                Loading student records...
              </p>
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !error && data.length === 0 && (
            <div className="card border-0 shadow-sm text-center">
              <div className="card-body p-5">
                <i className="fa-solid fa-user-slash fs-1 text-primary mb-3"></i>
                <h4 className="fw-bold">No Students Found</h4>
                <p className="text-secondary mb-4">
                  Add your first student record to get started.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={openAddForm}
                >
                  <i className="fa-solid fa-plus me-2"></i>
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
                  <div className="card h-100 border-0 shadow-sm overflow-hidden">
                    <div className="position-relative">
                      <img
                        src={
                          stu.image ||
                          "https://placehold.co/600x500?text=Student"
                        }
                        className="card-img-top"
                        alt={stu.studentName || "Student"}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://placehold.co/600x500?text=Student";
                        }}
                        style={{
                          height: "230px",
                          objectFit: "cover",
                        }}
                      />

                      <span className="position-absolute top-0 start-0 badge bg-dark m-3">
                        #{String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="card-body d-flex flex-column">
                      <span className="badge bg-primary-subtle text-primary rounded-pill align-self-start mb-2">
                        {stu.subject || "Student"}
                      </span>

                      <h5 className="card-title fw-bold text-truncate">
                        {stu.studentName || "Unnamed Student"}
                      </h5>

                      <div className="mb-3">
                        <div className="d-flex justify-content-between border-bottom py-2 gap-2">
                          <span className="text-secondary">Roll No</span>
                          <strong className="text-break">{stu.rollNo || "-"}</strong>
                        </div>

                        <div className="d-flex justify-content-between border-bottom py-2 gap-2">
                          <span className="text-secondary">Subject</span>
                          <strong className="text-truncate ms-2">
                            {stu.subject || "-"}
                          </strong>
                        </div>

                        <div className="d-flex justify-content-between py-2 gap-2">
                          <span className="text-secondary">SPI</span>
                          <strong>{stu.spi === "" || stu.spi == null ? "-" : stu.spi}</strong>
                        </div>
                      </div>

                      <div className="d-flex flex-wrap gap-2 mt-auto">
                        <Link
                          to={"/StudentDetails/" + stu.id}
                          className="btn btn-primary btn-sm flex-grow-1"
                        >
                          <i className="fa-solid fa-eye me-1"></i>
                          Details
                        </Link>

                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => handleEdit(stu)}
                          disabled={saving || deleteId !== null}
                          title="Edit student"
                          aria-label={"Edit " + (stu.studentName || "student")}
                        >
                          <i className="fa-solid fa-pen-to-square"></i>
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleDelete(stu.id)}
                          disabled={deleteId !== null || saving}
                          title="Delete student"
                          aria-label={"Delete " + (stu.studentName || "student")}
                        >
                          {String(deleteId) === String(stu.id) ? (
                            <span
                              className="spinner-border spinner-border-sm"
                              role="status"
                            ></span>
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
            <div className="text-center mt-4">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={fetchStudents}
                disabled={loading || deleteId !== null || saving}
              >
                <i className="fa-solid fa-rotate-right me-2"></i>
                Refresh Records
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">
          <span className="text-info fw-bold small">STUDENT MANAGEMENT</span>

          <h2 className="display-5 fw-bold mt-3">
            Keep your data
            <br />
            <span className="text-primary">organized.</span>
          </h2>

          <p className="text-secondary mx-auto mb-4">
            Add student records, explore details and keep your information
            accessible in one place.
          </p>

          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => {
              openAddForm();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            disabled={saving}
          >
            <i className="fa-solid fa-plus me-2"></i>
            Add New Student
          </button>
        </div>
      </section>
    </div>
  );
}

export default Crud;
