import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const apiurl =
    "https://6aabc293ea0e22daa6dc9561.mockapi.io/VehicleRental/" + id;

  const [data, setData] = useState({});
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [showEditForm, setShowEditForm] = useState(false);

  const [formData, setFormData] = useState({
    VehiclesName: "",
    CustomersName: "",
    BookingDate: "",
    Payments: "",
    Locations: "",
    VehicalCategories: "",
    VehicleImage: "",
  });

  /* =====================================================
     GET VEHICLE DETAILS
  ====================================================== */

  useEffect(() => {
    fetch(apiurl, {
      method: "GET",
    })
      .then((res) => res.json())
      .then((res) => {
        console.log("Vehicle Details =", res);

        setData(res);
        setLoading(false);
      })
  }, [apiurl]);

  /* =====================================================
     DELETE VEHICLE
  ====================================================== */

  const handleDelete = () => {
    setDeleteLoading(true);

    fetch(apiurl, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((res) => {
        navigate("/Vehicle", {
          replace: true,
        });
      })
  };

  /* =====================================================
     EDIT BUTTON
  ====================================================== */

  const handleEdit = () => {
    setFormData({
      VehiclesName: data.VehiclesName || "",
      CustomersName: data.CustomersName || "",
      BookingDate: data.BookingDate || "",
      Payments: data.Payments || "",
      Locations: data.Locations || "",
      VehicalCategories: data.VehicalCategories || "",
      VehicleImage: data.VehicleImage || "",
    });

    setShowEditForm(true);
  };

  /* =====================================================
     HANDLE EDIT INPUT
  ====================================================== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* =====================================================
     UPDATE VEHICLE
  ====================================================== */

  const handleUpdate = () => {
    fetch(apiurl, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Update failed");
        }

        return res.json();
      })
      .then((updatedData) => {
        console.log("Updated Vehicle =", updatedData);

        setData(updatedData);
        setShowEditForm(false);
      })
      .catch((error) => {
        console.log("Update Error =", error);
      });
  };

  /* =====================================================
     LOADING
  ====================================================== */

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center bg-light"
        style={{ minHeight: "100vh" }}
      >
        <div className="text-center">
          <div
            className="spinner-border text-primary"
            role="status"
            style={{
              width: "3rem",
              height: "3rem",
            }}
          >
            <span className="visually-hidden">Loading...</span>
          </div>

          <p className="text-secondary mt-3 mb-0">Loading...</p>
        </div>
      </div>
    );
  }

  /* =====================================================
     PAGE
  ====================================================== */

  return (
    <>
      {/* =================================================
          TOP HEADER
      ================================================== */}

      <section className="bg-light border-bottom py-3">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between">
            <div>
              <small className="text-primary fw-bold">
                NEXORA / VEHICLE DETAILS
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          MAIN DETAILS
      ================================================== */}

      <section className="bg-white py-4 py-md-5">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-stretch">
            {/* =================================================
                VEHICLE IMAGE
            ================================================== */}

            <div className="col-12 col-lg-7">
              <div
                className="bg-light rounded-4 overflow-hidden shadow-sm h-100 position-relative"
                style={{ minHeight: "450px" }}
              >
                <img
                  src={data.VehicleImage}
                  alt={data.VehiclesName}
                  className="w-100 h-100"
                  style={{
                    minHeight: "450px",
                    maxHeight: "600px",
                    objectFit: "cover",
                  }}
                />

                {/* CATEGORY */}

                <div className="position-absolute top-0 start-0 m-3">
                  <span className="badge bg-white text-dark border shadow-sm rounded-pill px-3 py-2">
                    <i className="fa-solid fa-car text-primary me-2"></i>

                    {data.VehicalCategories || "Vehicle"}
                  </span>
                </div>

                {/* IMAGE BOTTOM INFO */}

                <div className="position-absolute bottom-0 start-0 w-100 p-3 p-md-4">
                  <div
                    className="bg-dark bg-opacity-75 text-white rounded-3 p-3"
                    style={{
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <small className="text-info d-block mb-1">
                      NEXORA FLEET
                    </small>

                    <h5 className="fw-bold mb-0">{data.VehiclesName}</h5>
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                VEHICLE INFORMATION
            ================================================== */}

            <div className="col-12 col-lg-5">
              <div className="h-100">
                {/* TITLE */}

                <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
                  <i className="fa-solid fa-circle-info me-2"></i>
                  VEHICLE INFORMATION
                </span>

                <h1 className="display-5 fw-bold text-dark mb-2">
                  {data.VehiclesName}
                </h1>

                {/* LOCATION */}

                <div className="d-flex align-items-center mb-4">
                  <i className="fa-solid fa-location-dot text-primary me-2"></i>

                  <span className="text-secondary">
                    {data.Locations || "Location not available"}
                  </span>
                </div>

                {/* =================================================
                    CATEGORY
                ================================================== */}

                <div className="bg-light border rounded-3 p-3 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary-subtle text-primary rounded-3 p-3 me-3">
                      <i className="fa-solid fa-car-side"></i>
                    </div>

                    <div>
                      <small className="text-secondary d-block">
                        VEHICLE CATEGORY
                      </small>

                      <strong className="text-dark">
                        {data.VehicalCategories || "Not available"}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    CUSTOMER
                ================================================== */}

                <div className="bg-light border rounded-3 p-3 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-info-subtle text-info rounded-3 p-3 me-3">
                      <i className="fa-solid fa-user"></i>
                    </div>

                    <div>
                      <small className="text-secondary d-block">
                        CUSTOMER NAME
                      </small>

                      <strong className="text-dark">
                        {data.CustomersName || "Not available"}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    BOOKING DATE
                ================================================== */}

                <div className="bg-light border rounded-3 p-3 mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-success-subtle text-success rounded-3 p-3 me-3">
                      <i className="fa-regular fa-calendar"></i>
                    </div>

                    <div>
                      <small className="text-secondary d-block">
                        BOOKING DATE
                      </small>

                      <strong className="text-dark">
                        {data.BookingDate || "Not available"}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    PAYMENT
                ================================================== */}

                <div className="bg-light border rounded-3 p-3 mb-4">
                  <div className="d-flex align-items-center">
                    <div className="bg-warning-subtle text-warning rounded-3 p-3 me-3">
                      <i className="fa-solid fa-wallet"></i>
                    </div>

                    <div>
                      <small className="text-secondary d-block">PAYMENT</small>

                      <strong className="text-dark">
                        ${data.Payments || "0"}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* =================================================
                    BUTTONS
                ================================================== */}

                <div className="d-flex flex-wrap gap-2">
                  <Link
                    to="/Vehicle"
                    className="btn btn-outline-dark rounded-pill px-4 py-2"
                  >
                    <i className="fa-solid fa-arrow-left me-2"></i>
                    Back
                  </Link>

                  <button
                    className="btn btn-danger rounded-pill px-4 py-2"
                    onClick={handleDelete}
                    disabled={deleteLoading}
                  >
                    {deleteLoading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                        ></span>
                        Deleting...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-trash me-2"></i>
                        Delete
                      </>
                    )}
                  </button>

                  <button
                    className="btn btn-warning rounded-pill px-4 py-2"
                    onClick={handleEdit}
                  >
                    <i className="fa-solid fa-pen me-2"></i>
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          EDIT VEHICLE FORM
      ================================================== */}

      {showEditForm && (
        <section className="bg-light py-4 py-md-5">
          <div className="container">
            <div className="bg-white border rounded-4 shadow-sm p-4">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                  <small className="text-primary fw-bold">
                    NEXORA / EDIT VEHICLE
                  </small>

                  <h3 className="fw-bold text-dark mb-0 mt-1">Edit Vehicle</h3>
                </div>

                <button
                  className="btn btn-outline-secondary rounded-circle"
                  onClick={() => setShowEditForm(false)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              <div className="row g-3">
                {/* VEHICLE NAME */}

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Vehicle Name</label>

                  <input
                    type="text"
                    name="VehiclesName"
                    value={formData.VehiclesName}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* CUSTOMER NAME */}

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Customer Name
                  </label>

                  <input
                    type="text"
                    name="CustomersName"
                    value={formData.CustomersName}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* BOOKING DATE */}

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Booking Date</label>

                  <input
                    type="text"
                    name="BookingDate"
                    value={formData.BookingDate}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* PAYMENT */}

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Payment</label>

                  <input
                    type="text"
                    name="Payments"
                    value={formData.Payments}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* LOCATION */}

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Location</label>

                  <input
                    type="text"
                    name="Locations"
                    value={formData.Locations}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* VEHICLE CATEGORY */}

                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Vehicle Category
                  </label>

                  <input
                    type="text"
                    name="VehicalCategories"
                    value={formData.VehicalCategories}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* VEHICLE IMAGE */}

                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Vehicle Image URL
                  </label>

                  <input
                    type="text"
                    name="VehicleImage"
                    value={formData.VehicleImage}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>

                {/* BUTTONS */}

                <div className="col-12 d-flex flex-wrap gap-2 mt-3">
                  <button
                    className="btn btn-success rounded-pill px-4 py-2"
                    onClick={handleUpdate} >
                    Save 
                  </button>

                  <button
                    className="btn btn-outline-secondary rounded-pill px-4 py-2"
                    onClick={() => setShowEditForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =================================================
          QUICK INFORMATION
      ================================================== */}

      <section className="bg-light border-top border-bottom py-4">
        <div className="container">
          <div className="row g-3">
            {/* VEHICLE */}

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-4 p-3 h-100">
                <small className="text-secondary d-block mb-2">VEHICLE</small>

                <div className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-car text-primary"></i>

                  <strong className="text-dark text-truncate">
                    {data.VehiclesName}
                  </strong>
                </div>
              </div>
            </div>

            {/* CATEGORY */}

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-4 p-3 h-100">
                <small className="text-secondary d-block mb-2">CATEGORY</small>

                <div className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-tags text-primary"></i>

                  <strong className="text-dark text-truncate">
                    {data.VehicalCategories || "Vehicle"}
                  </strong>
                </div>
              </div>
            </div>

            {/* LOCATION */}

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-4 p-3 h-100">
                <small className="text-secondary d-block mb-2">LOCATION</small>

                <div className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-location-dot text-success"></i>

                  <strong className="text-dark text-truncate">
                    {data.Locations || "N/A"}
                  </strong>
                </div>
              </div>
            </div>

            {/* PAYMENT */}

            <div className="col-6 col-md-3">
              <div className="bg-white border rounded-4 p-3 h-100">
                <small className="text-secondary d-block mb-2">PAYMENT</small>

                <div className="d-flex align-items-center gap-2">
                  <i className="fa-solid fa-wallet text-warning"></i>

                  <strong className="text-dark">${data.Payments || "0"}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          BOTTOM CTA
      ================================================== */}

      <section className="bg-dark py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-8">
              <span className="text-info small fw-bold">
                NEXORA VEHICLE COLLECTION
              </span>

              <h2 className="display-6 fw-bold text-white mt-2 mb-2">
                Ready for your
                <span className="text-info"> next journey?</span>
              </h2>

              <p className="text-white-50 mb-0">
                Explore more vehicles and find the right ride for your plans.
              </p>
            </div>

            <div className="col-12 col-lg-4 text-lg-end">
              <Link
                to="/Vehicle"
                className="btn btn-light rounded-pill px-4 py-3"
              >
                Explore Fleet
                <i className="fa-solid fa-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default VehicleDetails;
