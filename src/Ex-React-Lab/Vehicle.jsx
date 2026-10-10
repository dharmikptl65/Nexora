
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Vehicle() {
  const apiurl =
    "https://6aabc293ea0e22daa6dc9561.mockapi.io/VehicleRental";

  const emptyForm = {
    VehiclesName: "",
    CustomersName: "",
    BookingDate: "",
    Payments: "",
    Locations: "",
    VehicalCategories: "",
    VehicleImage: "",
  };

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  function fetchVehicles() {
    setLoading(true);
    setLoadError("");

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load vehicles. Please try again.");
        }

        return res.json();
      })
      .then((res) => {
        if (!Array.isArray(res)) {
          throw new Error("Invalid vehicle data received.");
        }

        setData(res);
      })
      .catch((error) => {
        console.log("Vehicle Fetch Error =", error);
        setLoadError(error.message || "Something went wrong.");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchVehicles();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setErrorMessage("");
  }

  function handleEdit(vehicle) {
    setFormData({
      VehiclesName: vehicle.VehiclesName || "",
      CustomersName: vehicle.CustomersName || "",
      BookingDate: vehicle.BookingDate || "",
      Payments: vehicle.Payments || "",
      Locations: vehicle.Locations || "",
      VehicalCategories: vehicle.VehicalCategories || "",
      VehicleImage: vehicle.VehicleImage || "",
    });

    setEditingId(vehicle.id);
    setShowForm(true);
    setErrorMessage("");
    setSuccessMessage("");

    document
      .getElementById("vehicle-form")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSave(e) {
    e.preventDefault();

    if (saving) return;

    const values = Object.values(formData);

    if (values.some((value) => !String(value).trim())) {
      setErrorMessage("Please fill all fields before saving.");
      return;
    }

    if (
      formData.VehicleImage.trim() &&
      !/^https?:\/\/\S+/i.test(formData.VehicleImage.trim())
    ) {
      setErrorMessage("Please enter a valid image URL starting with http:// or https://.");
      return;
    }

    setSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    const isEditing = editingId !== null;
    const url = isEditing ? `${apiurl}/${editingId}` : apiurl;

    fetch(url, {
      method: isEditing ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            isEditing
              ? "Unable to update vehicle. Please try again."
              : "Unable to add vehicle. Please try again."
          );
        }

        return res.json();
      })
      .then((savedVehicle) => {
        if (isEditing) {
          setData((previous) =>
            previous.map((item) =>
              item.id === editingId ? savedVehicle : item
            )
          );

          setSuccessMessage("Vehicle updated successfully.");
        } else {
          setData((previous) => [...previous, savedVehicle]);
          setSuccessMessage("Vehicle added successfully.");
        }

        setFormData(emptyForm);
        setEditingId(null);
        setShowForm(false);
        setErrorMessage("");
      })
      .catch((error) => {
        console.log("Vehicle Save Error =", error);
        setErrorMessage(error.message || "Unable to save vehicle.");
      })
      .finally(() => {
        setSaving(false);
      });
  }

  function handleDelete(id, name) {
    if (deleteId !== null) return;

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${name || "this vehicle"}"?`
    );

    if (!confirmDelete) return;

    setDeleteId(id);
    setErrorMessage("");
    setSuccessMessage("");

    fetch(`${apiurl}/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to delete vehicle. Please try again.");
        }

        return res.json();
      })
      .then(() => {
        setData((previous) => previous.filter((item) => item.id !== id));

        if (editingId === id) {
          resetForm();
        }

        setSuccessMessage("Vehicle deleted successfully.");
      })
      .catch((error) => {
        console.log("Vehicle Delete Error =", error);
        setErrorMessage(error.message || "Unable to delete vehicle.");
      })
      .finally(() => {
        setDeleteId(null);
      });
  }

  return (
    <>
      {/* HERO */}
      <section className="bg-light py-4 py-md-5">
        <div className="container">
          <div
            className="rounded-4 overflow-hidden shadow position-relative"
            style={{
              background:
                "linear-gradient(120deg, #101828, #172033 60%, #0d6efd)",
              minHeight: "350px",
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{ objectFit: "cover" }}
            >
              <source
                src="https://videos.pexels.com/video-files/27168265/12088929_2560_1440_25fps.mp4"
                type="video/mp4"
              />
            </video>

            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,.85), rgba(0,0,0,.45))",
              }}
            ></div>

            <div className="position-relative p-4 p-md-5 text-white">
              <span className="badge bg-primary rounded-pill px-3 py-2 mb-3">
                <i className="fa-solid fa-car me-2"></i>
                NEXORA VEHICLES
              </span>

              <h1 className="display-4 fw-bold">
                Find a ride
                <br />
                <span className="text-info">for every journey.</span>
              </h1>

              <p className="text-white-50 mb-4">
                Explore vehicles, manage bookings and choose your next ride.
              </p>

              <a
                href="#vehicle-collection"
                className="btn btn-primary rounded-pill px-4"
              >
                Explore Vehicles
                <i className="fa-solid fa-arrow-down ms-2"></i>
              </a>

              <div className="mt-4">
                <h4 className="fw-bold mb-0">
                  {loading ? "..." : data.length}
                </h4>
                <small className="text-white-50">Vehicles in collection</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VEHICLE COLLECTION */}
      <section id="vehicle-collection" className="bg-light py-5">
        <div className="container">
          <div className="row align-items-end g-3 mb-4">
            <div className="col-lg-8">
              <span className="text-primary small fw-bold">
                EXPLORE OUR FLEET
              </span>

              <h2 className="display-6 fw-bold text-dark mt-2">
                Pick your <span className="text-primary">perfect ride.</span>
              </h2>

              <p className="text-secondary mb-0">
                Add, view, edit and delete vehicle records.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end">
              <button
                type="button"
                className="btn btn-dark rounded-pill px-4"
                onClick={() => {
                  if (showForm) {
                    resetForm();
                  } else {
                    setFormData(emptyForm);
                    setEditingId(null);
                    setErrorMessage("");
                    setShowForm(true);
                  }
                }}
              >
                <i
                  className={`fa-solid ${showForm ? "fa-xmark" : "fa-plus"} me-2`}
                ></i>
                {showForm ? "Close Form" : "Add Vehicle"}
              </button>
            </div>
          </div>

          {/* MESSAGES */}
          {successMessage && (
            <div className="alert alert-success alert-dismissible" role="alert">
              <i className="fa-solid fa-circle-check me-2"></i>
              {successMessage}

              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setSuccessMessage("")}
              ></button>
            </div>
          )}

          {errorMessage && !showForm && (
            <div className="alert alert-danger" role="alert">
              {errorMessage}
            </div>
          )}

          {/* ADD / EDIT FORM */}
          {showForm && (
            <div
              id="vehicle-form"
              className="card border-0 shadow-sm rounded-4 mb-5"
            >
              <div className="card-body p-4 p-md-5">
                <h4 className="fw-bold mb-2">
                  {editingId !== null ? "Edit Vehicle" : "Add New Vehicle"}
                </h4>

                <p className="text-secondary">
                  Enter the required vehicle and booking information.
                </p>

                <form onSubmit={handleSave}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="vehicleName" className="form-label fw-semibold">
                        Vehicle Name
                      </label>
                      <input
                        id="vehicleName"
                        name="VehiclesName"
                        className="form-control"
                        placeholder="e.g. Hyundai Creta"
                        value={formData.VehiclesName}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="customerName" className="form-label fw-semibold">
                        Customer Name
                      </label>
                      <input
                        id="customerName"
                        name="CustomersName"
                        className="form-control"
                        placeholder="Enter customer name"
                        value={formData.CustomersName}
                        onChange={handleChange}
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="bookingDate" className="form-label fw-semibold">
                        Booking Date
                      </label>
                      <input
                        id="bookingDate"
                        name="BookingDate"
                        type="date"
                        className="form-control"
                        value={formData.BookingDate}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="payment" className="form-label fw-semibold">
                        Payment
                      </label>
                      <input
                        id="payment"
                        name="Payments"
                        type="number"
                        min="0"
                        step="0.01"
                        className="form-control"
                        placeholder="Enter payment amount"
                        value={formData.Payments}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="location" className="form-label fw-semibold">
                        Location
                      </label>
                      <input
                        id="location"
                        name="Locations"
                        className="form-control"
                        placeholder="Enter location"
                        value={formData.Locations}
                        onChange={handleChange}
                        maxLength={150}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="category" className="form-label fw-semibold">
                        Vehicle Category
                      </label>
                      <select
                        id="category"
                        name="VehicalCategories"
                        className="form-select"
                        value={formData.VehicalCategories}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select category</option>
                        <option value="Bike">Bike</option>
                        <option value="Hatchback">Hatchback</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Luxury">Luxury</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="vehicleImage" className="form-label fw-semibold">
                        Vehicle Image URL
                      </label>
                      <input
                        id="vehicleImage"
                        name="VehicleImage"
                        type="url"
                        className="form-control"
                        placeholder="https://example.com/vehicle.jpg"
                        value={formData.VehicleImage}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <div className="alert alert-danger mt-3 mb-0" role="alert">
                      <i className="fa-solid fa-circle-exclamation me-2"></i>
                      {errorMessage}
                    </div>
                  )}

                  <div className="d-flex flex-wrap gap-2 mt-4">
                    <button
                      type="submit"
                      className="btn btn-success px-4"
                      disabled={saving}
                    >
                      {saving ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2"></span>
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="fa-solid fa-floppy-disk me-2"></i>
                          {editingId !== null ? "Update Vehicle" : "Save Vehicle"}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4"
                      onClick={resetForm}
                      disabled={saving}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* FETCH ERROR */}
          {!loading && loadError && (
            <div className="alert alert-danger text-center p-4" role="alert">
              <h5 className="fw-bold">Unable to load vehicles</h5>
              <p>{loadError}</p>
              <button
                type="button"
                className="btn btn-danger"
                onClick={fetchVehicles}
              >
                <i className="fa-solid fa-rotate-right me-2"></i>
                Try Again
              </button>
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-secondary mt-3">Loading vehicles...</p>
            </div>
          )}

          {/* VEHICLE CARDS */}
          {!loading && !loadError && data.length > 0 && (
            <div className="row g-3 g-md-4">
              {data.map((vehicle) => (
                <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={vehicle.id}>
                  <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                    <div className="position-relative bg-white">
                      <img
                        src={vehicle.VehicleImage}
                        alt={vehicle.VehiclesName || "Vehicle"}
                        className="w-100"
                        loading="lazy"
                        style={{ height: "210px", objectFit: "cover" }}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://placehold.co/600x400?text=Vehicle";
                        }}
                      />

                      <span className="badge bg-primary position-absolute top-0 start-0 m-3">
                        {vehicle.VehicalCategories || "Vehicle"}
                      </span>
                    </div>

                    <div className="card-body p-3 d-flex flex-column">
                      <h5 className="fw-bold text-dark">
                        {vehicle.VehiclesName || "Unnamed Vehicle"}
                      </h5>

                      <p className="text-secondary small mb-2">
                        <i className="fa-solid fa-user me-2"></i>
                        {vehicle.CustomersName || "No customer"}
                      </p>

                      <p className="text-secondary small mb-2">
                        <i className="fa-solid fa-location-dot me-2"></i>
                        {vehicle.Locations || "Location unavailable"}
                      </p>

                      <p className="text-secondary small mb-3">
                        <i className="fa-regular fa-calendar me-2"></i>
                        {vehicle.BookingDate || "No booking date"}
                      </p>

                      <p className="fw-bold text-success mb-3">
                        <i className="fa-solid fa-wallet me-2"></i>
                        {vehicle.Payments !== undefined &&
                        vehicle.Payments !== ""
                          ? `₹${vehicle.Payments}`
                          : "Payment not set"}
                      </p>

                      <div className="d-flex flex-wrap gap-2 mt-auto">
                        <Link
                          to={`/VehicleDetails/${vehicle.id}`}
                          className="btn btn-primary btn-sm flex-grow-1"
                        >
                          View Details
                        </Link>

                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          title="Edit vehicle"
                          aria-label={`Edit ${vehicle.VehiclesName || "vehicle"}`}
                          onClick={() => handleEdit(vehicle)}
                          disabled={deleteId !== null || saving}
                        >
                          <i className="fa-solid fa-pen"></i>
                        </button>

                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          title="Delete vehicle"
                          aria-label={`Delete ${vehicle.VehiclesName || "vehicle"}`}
                          onClick={() =>
                            handleDelete(vehicle.id, vehicle.VehiclesName)
                          }
                          disabled={deleteId !== null || saving}
                        >
                          {deleteId === vehicle.id ? (
                            <span className="spinner-border spinner-border-sm"></span>
                          ) : (
                            <i className="fa-solid fa-trash"></i>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EMPTY STATE */}
          {!loading && !loadError && data.length === 0 && (
            <div className="bg-white border rounded-4 text-center p-5">
              <i className="fa-solid fa-car fs-1 text-secondary mb-3"></i>
              <h4 className="fw-bold">No vehicles available</h4>
              <p className="text-secondary">
                Add a vehicle to start building your fleet.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowForm(true)}
              >
                <i className="fa-solid fa-plus me-2"></i>
                Add First Vehicle
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-dark py-5">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-lg-8">
              <h2 className="text-white fw-bold display-6">
                Choose your ride.
                <span className="text-info"> Hit the road.</span>
              </h2>
              <p className="text-white-50 mb-0">
                Manage your fleet and explore your next journey with Nexora.
              </p>
            </div>

            <div className="col-lg-4 text-lg-end">
              <a href="#vehicle-collection" className="btn btn-light rounded-pill px-4 py-3">
                Explore Fleet
                <i className="fa-solid fa-arrow-up ms-2"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Vehicle;
