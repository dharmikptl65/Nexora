import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Crud() {
  const [data, setData] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const apiurl = "https://6aa2813bccb3db9689a68d61.mockapi.io/studentdata";

  const [formData, setFormData] = useState({
    studentName: "",
    rollNo: "",
    subject: "",
    spi: "",
    phone: "",
    address: "",
    city: "",
    image: "",
  });

  // =========================
  // FETCH STUDENTS
  // =========================

  useEffect(() => {
    fetch(apiurl)

      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      })
  }, []);

  // =========================
  // FORM INPUT
  // =========================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // ADD STUDENT
  // =========================

  const handleSubmit = (e) => {
    e.preventDefault();

    setSaving(true);

    fetch(apiurl, {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((newStudent) => {
        setData([...data, newStudent]);

        setFormData({
          studentName: "",
          rollNo: "",
          subject: "",
          spi: "",
          phone: "",
          address: "",
          city: "",
          image: "",
        });

        setShowForm(false);
        setSaving(false);
      });
  };

  const handleDelete = (id) => {
    setDeleteId(id);

    fetch(apiurl + "/" + id, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        setTimeout(() => {
          setData(data.filter((item) => item.id !== id));
          setDeleteId(null);
        }, 100);
      });
  };

  return (
    <div className="bg-light min-vh-100">
      {/* =========================================================
          HERO
      ========================================================= */}

      <section className="bg-white border-bottom">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            {/* LEFT */}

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
                View student information and manage your student records from
                one simple workspace.
              </p>
            </div>

            {/* RIGHT */}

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

                        <div className="text-info fw-semibold mt-2">Active</div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary bg-opacity-25 rounded p-3 mt-3">
                    <div className="d-flex align-items-center gap-3">
                      <div className="bg-primary bg-opacity-25 rounded-circle p-2">
                        <i className="fa-solid fa-database text-info"></i>
                      </div>

                      <div>
                        <div className="fw-semibold">API Connected</div>

                        <small className="text-secondary">
                          Dynamic student records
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

      {/* =========================================================
          STATS
      ========================================================= */}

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
                <h2 className="fw-bold mb-1">100%</h2>

                <small className="text-secondary">Responsive</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          ADD STUDENT FORM
      ========================================================= */}

      {showForm && (
        <section className="py-5 bg-white">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-9 col-xl-8">
                <div className="card border-0 shadow-sm">
                  <div className="card-body p-4 p-md-5">
                    {/* FORM HEADER */}

                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div>
                        <span className="text-primary fw-bold small">
                          NEW RECORD
                        </span>

                        <h3 className="fw-bold mt-2 mb-1">Add Student</h3>

                        <p className="text-secondary mb-0">
                          Enter student information below.
                        </p>
                      </div>

                      <button
                        type="button"
                        className="btn btn-light border rounded-circle"
                        onClick={() => setShowForm(false)}
                      >
                        <i className="fa-solid fa-xmark"></i>
                      </button>
                    </div>

                    {/* FORM */}

                    <form onSubmit={handleSubmit}>
                      <div className="row g-3">
                        {/* STUDENT NAME */}

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Student Name
                          </label>

                          <input
                            type="text"
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter student name"
                            required
                          />
                        </div>

                        {/* ROLL NO */}

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Roll No
                          </label>

                          <input
                            type="text"
                            name="rollNo"
                            value={formData.rollNo}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter roll number"
                            required
                          />
                        </div>

                        {/* SUBJECT */}

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Subject
                          </label>

                          <input
                            type="text"
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter subject"
                            required
                          />
                        </div>

                        {/* SPI */}

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">SPI</label>

                          <input
                            type="number"
                            step="0.01"
                            name="spi"
                            value={formData.spi}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter SPI"
                          />
                        </div>

                        {/* PHONE */}

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">
                            Phone Number
                          </label>

                          <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter phone number"
                          />
                        </div>

                        {/* CITY */}

                        <div className="col-12 col-md-6">
                          <label className="form-label fw-semibold">City</label>

                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Enter city"
                          />
                        </div>

                        {/* ADDRESS */}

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
                          />
                        </div>

                        {/* IMAGE */}

                        <div className="col-12">
                          <label className="form-label fw-semibold">
                            Image URL
                          </label>

                          <input
                            type="text"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            className="form-control"
                            placeholder="Paste image URL"
                          />
                        </div>
                      </div>

                      {/* BUTTONS */}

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
                              Saving...
                            </>
                          ) : (
                            <>Save</>
                          )}
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-secondary px-4"
                          onClick={() => setShowForm(false)}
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

      {/* =========================================================
          STUDENT LIST
      ========================================================= */}

      <section className="py-5">
        <div className="container">
          {/* LIST HEADER */}

          <div className="row align-items-center mb-4">
            {/* LEFT */}

            <div className="col-12 col-md-8">
              <span className="text-primary fw-bold small">YOUR RECORDS</span>

              <h2 className="display-6 fw-bold mt-2 mb-2">Student List</h2>

              <p className="text-secondary mb-0">
                View student information and explore individual details.
              </p>
            </div>

            {/* RIGHT */}

            <div className="col-12 col-md-4 mt-3 mt-md-0">
              <div className="d-flex flex-column align-items-stretch align-items-md-end gap-2">
                {/* ADD STUDENT */}

                <button
                  type="button"
                  className="btn btn-primary px-4"
                  onClick={() => setShowForm(!showForm)}
                >
                  <i
                    className={`fa-solid ${
                      showForm ? "fa-xmark" : "fa-plus"
                    } me-2`}
                  ></i>

                  {showForm ? "Close Form" : "Add Student"}
                </button>

                {/* RECORDS */}

                <span className="badge bg-white text-dark border px-3 py-2">
                  <i className="fa-solid fa-circle text-success me-2"></i>
                  {data.length} Records Available
                </span>
              </div>
            </div>
          </div>

          {/* =====================================================
              LOADING
          ===================================================== */}

          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>

              <p className="text-secondary mt-3 mb-0">Loading...</p>
            </div>
          )}

          {/* =====================================================
              EMPTY
          ===================================================== */}

          {!loading && data.length === 0 && (
            <div className="card border-0 shadow-sm text-center">
              <div className="card-body p-5">
                <div className="mb-3">
                  <i className="fa-solid fa-user-slash fs-1 text-primary"></i>
                </div>

                <h4 className="fw-bold">No Students Found</h4>

                <p className="text-secondary mb-4">
                  Add your first student record to get started.
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => setShowForm(true)}
                >
                  <i className="fa-solid fa-plus me-2"></i>
                  Add Student
                </button>
              </div>
            </div>
          )}

          {/* =====================================================
              STUDENT CARDS
          ===================================================== */}

          {!loading && data.length > 0 && (
            <div className="row g-4">
              {data.map((stu, index) => (
                <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={stu.id}>
                  <div className="card h-100 border-0 shadow-sm overflow-hidden">
                    {/* IMAGE */}

                    <div className="position-relative">
                      <img
                        src={
                          stu.image ||
                          "https://via.placeholder.com/600x500?text=Student"
                        }
                        className="card-img-top"
                        alt={stu.studentName}
                        style={{
                          height: "230px",
                          objectFit: "cover",
                        }}
                      />

                      <span className="position-absolute top-0 start-0 badge bg-dark m-3">
                        #{String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* BODY */}

                    <div className="card-body d-flex flex-column">
                      <span className="badge bg-primary-subtle text-primary rounded-pill align-self-start mb-2">
                        {stu.subject || "Student"}
                      </span>

                      <h5 className="card-title fw-bold text-truncate">
                        {stu.studentName}
                      </h5>

                      <div className="mb-3">
                        <div className="d-flex justify-content-between border-bottom py-2">
                          <span className="text-secondary">Roll No</span>

                          <strong>{stu.rollNo}</strong>
                        </div>

                        <div className="d-flex justify-content-between py-2">
                          <span className="text-secondary">Subject</span>

                          <strong className="text-truncate ms-2">
                            {stu.subject}
                          </strong>
                        </div>
                      </div>

                      {/* MORE INFO */}

                      <div className="d-flex gap-2">
                        <Link
                          to={"/StudentDetails/" + stu.id}
                          className="btn btn-primary"
                        >
                          View Details
                        </Link>

                        {deleteId === stu.id ? (
                          <button className="btn btn-light" disabled>
                            <span
                              className="spinner-border spinner-border-sm text-danger"
                              role="status"
                            ></span>
                          </button>
                        ) : (
                          <button
                            className="btn btn-light"
                            onClick={() => handleDelete(vehicle.id)}
                          >
                            <i
                              className="fa-regular fa-trash-can"
                              style={{ color: "rgb(240, 63, 69)" }}
                            ></i>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          BOTTOM CTA
      ========================================================= */}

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
            className="btn btn-primary btn-lg"
            onClick={() => {
              setShowForm(true);

              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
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
