import { useEffect, useState } from "react";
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

  // NEW: Bootstrap confirmation modal state
  const [vehicleToDelete, setVehicleToDelete] = useState(null);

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
      setErrorMessage(
        "Please enter a valid image URL starting with http:// or https://."
      );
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

  // Open custom confirmation modal instead of browser confirm
  function handleDelete(id, name) {
    if (deleteId !== null || saving) return;

    setErrorMessage("");
    setSuccessMessage("");

    setVehicleToDelete({
      id,
      name: name || "this vehicle",
    });
  }

  // Actually delete only after user clicks Delete Vehicle
  function confirmDelete() {
    if (!vehicleToDelete || deleteId !== null) return;

    const id = vehicleToDelete.id;

    setDeleteId(id);
    setErrorMessage("");
    setSuccessMessage("");
    setVehicleToDelete(null);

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

        if (String(editingId) === String(id)) {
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
    <div style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
      {/* HERO */}
      <section className="py-4 py-md-5">
        <div className="app-container">
          <div
            className="rounded-4 overflow-hidden position-relative shadow"
            style={{
              background: "#1a2b49",
              minHeight: "360px",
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
                  "linear-gradient(90deg, rgba(26,43,73,0.92) 0%, rgba(26,43,73,0.65) 60%, rgba(26,43,73,0.3) 100%)",
              }}
            ></div>

            <div
              className="position-relative p-4 p-md-5 text-white"
              style={{ maxWidth: "680px" }}
            >
              <span className="gyg-pill gyg-pill-coral mb-3">
                <i className="fa-solid fa-car"></i>
                VEHICLE MANAGEMENT
              </span>

              <h1
                style={{
                  fontSize: "clamp(32px, 4.8vw, 54px)",
                  fontWeight: 800,
                  color: "#ffffff",
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  marginBottom: "16px",
                }}
              >
                Explore the{" "}
                <span style={{ color: "var(--gyg-coral)" }}>
                  Nexora Fleet.
                </span>
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  color: "#d0d9e5",
                  lineHeight: 1.7,
                  marginBottom: "28px",
                }}
              >
                Browse car rental records, manage bookings, update customer
                information and track payments across your entire fleet.
              </p>

              <div className="d-flex flex-wrap gap-2">
                <a href="#vehicles-list" className="gyg-btn-primary">
                  Browse Fleet
                  <i className="fa-solid fa-arrow-down"></i>
                </a>

                <button
                  type="button"
                  className="gyg-btn-outline"
                  onClick={() => {
                    setShowForm(true);
                    document
                      .getElementById("vehicle-form")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <i className="fa-solid fa-plus"></i>
                  Add Vehicle
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOTIFICATIONS */}
      <div className="app-container">
        {successMessage && (
          <div
            className="alert alert-success alert-dismissible fade show rounded-3"
            role="alert"
          >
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

        {errorMessage && (
          <div className="alert alert-danger rounded-3" role="alert">
            <i className="fa-solid fa-triangle-exclamation me-2"></i>
            {errorMessage}
          </div>
        )}

        {loadError && (
          <div className="alert alert-danger rounded-3" role="alert">
            <div className="d-flex justify-content-between align-items-center">
              <span>
                <i className="fa-solid fa-triangle-exclamation me-2"></i>
                {loadError}
              </span>
              <button
                type="button"
                className="btn btn-outline-danger btn-sm"
                onClick={fetchVehicles}
              >
                Retry
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ADD / EDIT VEHICLE FORM */}
      {showForm && (
        <section className="py-4" id="vehicle-form">
          <div className="app-container">
            <div className="row justify-content-center">
              <div className="col-12 col-lg-9 col-xl-8">
                <div className="gyg-card p-4 p-md-5">
                  <div className="d-flex justify-content-between align-items-center mb-4 gap-3">
                    <div>
                      <span className="gyg-pill gyg-pill-coral mb-2">
                        {editingId !== null
                          ? "UPDATE FLEET"
                          : "NEW FLEET ENTRY"}
                      </span>
                      <h3
                        style={{
                          fontSize: "24px",
                          fontWeight: 800,
                          color: "var(--gyg-navy)",
                          margin: "4px 0",
                        }}
                      >
                        {editingId !== null
                          ? "Edit Vehicle Details"
                          : "Add Vehicle to Fleet"}
                      </h3>
                      <p
                        style={{
                          color: "var(--gyg-text-secondary)",
                          fontSize: "14px",
                          margin: 0,
                        }}
                      >
                        Enter vehicle, booking and payment information.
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
                      onClick={resetForm}
                      disabled={saving}
                      aria-label="Close form"
                    >
                      <i className="fa-solid fa-xmark"></i>
                    </button>
                  </div>

                  <form onSubmit={handleSave}>
                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <label className="gyg-label">Vehicle Name *</label>
                        <input
                          type="text"
                          name="VehiclesName"
                          value={formData.VehiclesName}
                          onChange={handleChange}
                          className="gyg-input"
                          placeholder="e.g. Tesla Model 3"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="gyg-label">Vehicle Category *</label>
                        <input
                          type="text"
                          name="VehicalCategories"
                          value={formData.VehicalCategories}
                          onChange={handleChange}
                          className="gyg-input"
                          placeholder="e.g. Electric Sedan, SUV"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="gyg-label">Customer Name *</label>
                        <input
                          type="text"
                          name="CustomersName"
                          value={formData.CustomersName}
                          onChange={handleChange}
                          className="gyg-input"
                          placeholder="e.g. Sarah Jenkins"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="gyg-label">Booking Date *</label>
                        <input
                          type="date"
                          name="BookingDate"
                          value={formData.BookingDate}
                          onChange={handleChange}
                          className="gyg-input"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="gyg-label">Location / City *</label>
                        <input
                          type="text"
                          name="Locations"
                          value={formData.Locations}
                          onChange={handleChange}
                          className="gyg-input"
                          placeholder="e.g. San Francisco Airport"
                          required
                        />
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="gyg-label">Payments / Rate *</label>
                        <input
                          type="text"
                          name="Payments"
                          value={formData.Payments}
                          onChange={handleChange}
                          className="gyg-input"
                          placeholder="e.g. $120 / day"
                          required
                        />
                      </div>

                      <div className="col-12">
                        <label className="gyg-label">Vehicle Image URL *</label>
                        <input
                          type="url"
                          name="VehicleImage"
                          value={formData.VehicleImage}
                          onChange={handleChange}
                          className="gyg-input"
                          placeholder="https://images.unsplash.com/photo-..."
                          required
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
                            Saving...
                          </>
                        ) : (
                          <>
                            <i className="fa-solid fa-floppy-disk"></i>
                            {editingId !== null
                              ? "Update Vehicle"
                              : "Save Vehicle"}
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="gyg-btn-outline"
                        onClick={resetForm}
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

      {/* VEHICLE FLEET LIST */}
      <section className="py-5" id="vehicles-list">
        <div className="app-container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
            <div>
              <span className="gyg-section-kicker">RENTAL FLEET</span>
              <h2 className="gyg-section-title">Available Vehicles</h2>
              <p className="gyg-section-desc">
                Browse rental listings, check booking status and view rental
                details.
              </p>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="gyg-btn-primary"
                onClick={() => {
                  if (showForm) {
                    resetForm();
                  } else {
                    setShowForm(true);
                    document
                      .getElementById("vehicle-form")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <i
                  className={`fa-solid ${showForm ? "fa-xmark" : "fa-plus"}`}
                ></i>
                {showForm ? "Close Form" : "Add Vehicle"}
              </button>

              <span
                className="gyg-pill gyg-pill-neutral"
                style={{ padding: "8px 14px" }}
              >
                <i
                  className="fa-solid fa-circle text-success me-1"
                  style={{ fontSize: "8px" }}
                ></i>
                {data.length} Vehicles
              </span>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-5">
              <div
                className="spinner-border text-primary"
                style={{ width: "2.5rem", height: "2.5rem" }}
              ></div>
              <p className="text-muted mt-3">Loading vehicle fleet...</p>
            </div>
          )}

          {/* Empty state */}
          {!loading && !loadError && data.length === 0 && (
            <div className="gyg-card text-center p-5">
              <i className="fa-solid fa-car-tunnel fs-1 text-muted mb-3"></i>
              <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>
                No Vehicles Found
              </h4>
              <p className="text-secondary mb-4">
                Add your first vehicle record to populate the fleet.
              </p>
              <div>
                <button
                  type="button"
                  className="gyg-btn-primary"
                  onClick={() => setShowForm(true)}
                >
                  <i className="fa-solid fa-plus"></i> Add Vehicle
                </button>
              </div>
            </div>
          )}

          {/* Vehicle Cards Grid */}
          {!loading && data.length > 0 && (
            <div className="row g-4">
              {data.map((vehicle) => (
                <div className="col-12 col-sm-6 col-lg-4" key={vehicle.id}>
                  <div className="gyg-activity-card">
                    <div
                      className="position-relative"
                      style={{ height: "220px", background: "#f1f4f8" }}
                    >
                      <img
                        src={
                          vehicle.VehicleImage ||
                          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80"
                        }
                        alt={vehicle.VehiclesName || "Vehicle"}
                        className="w-100 h-100"
                        style={{ objectFit: "cover" }}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80";
                        }}
                      />

                      <span
                        className="gyg-pill gyg-pill-neutral position-absolute top-0 start-0 m-3"
                        style={{
                          background: "rgba(255, 255, 255, 0.92)",
                          fontSize: "10.5px",
                        }}
                      >
                        <i
                          className="fa-solid fa-car me-1"
                          style={{ color: "var(--gyg-coral)" }}
                        ></i>
                        {vehicle.VehicalCategories || "Vehicle"}
                      </span>

                      {vehicle.Locations && (
                        <span
                          className="gyg-pill gyg-pill-neutral position-absolute bottom-0 start-0 m-3"
                          style={{
                            background: "rgba(255, 255, 255, 0.92)",
                            fontSize: "10.5px",
                          }}
                        >
                          <i className="fa-solid fa-location-dot text-danger me-1"></i>
                          {vehicle.Locations}
                        </span>
                      )}

                      <button
                        type="button"
                        className="gyg-favorite-btn"
                        aria-label="Save vehicle"
                      >
                        <i className="fa-regular fa-heart"></i>
                      </button>
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <div className="d-flex align-items-center justify-content-between mb-2">
                        <div className="gyg-rating">
                          <i className="fa-solid fa-star"></i>
                          <span>4.9</span>
                          <span className="gyg-rating-count">
                            (verified fleet)
                          </span>
                        </div>
                      </div>

                      <h5
                        style={{
                          fontWeight: 700,
                          fontSize: "17px",
                          color: "var(--gyg-navy)",
                          marginBottom: "12px",
                        }}
                        className="text-truncate"
                        title={vehicle.VehiclesName}
                      >
                        {vehicle.VehiclesName || "Unnamed Vehicle"}
                      </h5>

                      <div className="mb-3" style={{ fontSize: "13px" }}>
                        <div
                          className="d-flex justify-content-between py-1 border-bottom"
                          style={{ borderColor: "var(--gyg-border-subtle)" }}
                        >
                          <span style={{ color: "var(--gyg-text-muted)" }}>
                            Customer
                          </span>
                          <strong style={{ color: "var(--gyg-navy)" }}>
                            {vehicle.CustomersName || "-"}
                          </strong>
                        </div>

                        <div
                          className="d-flex justify-content-between py-1 border-bottom"
                          style={{ borderColor: "var(--gyg-border-subtle)" }}
                        >
                          <span style={{ color: "var(--gyg-text-muted)" }}>
                            Booking Date
                          </span>
                          <span style={{ color: "var(--gyg-navy)" }}>
                            {vehicle.BookingDate || "-"}
                          </span>
                        </div>

                        <div className="d-flex justify-content-between py-1">
                          <span style={{ color: "var(--gyg-text-muted)" }}>
                            Rental Rate
                          </span>
                          <strong style={{ color: "var(--gyg-coral)" }}>
                            {vehicle.Payments || "-"}
                          </strong>
                        </div>
                      </div>

                      <div
                        className="d-flex align-items-center gap-2 mt-auto pt-2 border-top"
                        style={{ borderColor: "var(--gyg-border-subtle)" }}
                      >
                        <Link
                          to={"/VehicleDetails/" + vehicle.id}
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
                          onClick={() => handleEdit(vehicle)}
                          disabled={saving || deleteId !== null}
                          title="Edit vehicle"
                          aria-label={
                            "Edit " + (vehicle.VehiclesName || "vehicle")
                          }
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
                          onClick={() =>
                            handleDelete(vehicle.id, vehicle.VehiclesName)
                          }
                          disabled={deleteId !== null || saving}
                          title="Delete vehicle"
                          aria-label={
                            "Delete " + (vehicle.VehiclesName || "vehicle")
                          }
                        >
                          {String(deleteId) === String(vehicle.id) ? (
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
                onClick={fetchVehicles}
                disabled={loading || deleteId !== null || saving}
              >
                <i className="fa-solid fa-rotate-right"></i>
                Refresh Fleet Records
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
            NEXORA FLEET
          </span>

          <h2
            style={{
              fontSize: "clamp(26px, 3.6vw, 42px)",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
            }}
          >
            Ready to manage your{" "}
            <span style={{ color: "var(--gyg-coral)" }}>fleet?</span>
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
            Add new vehicle rentals, update driver details and keep track of
            all reservations in one place.
          </p>

          <button
            type="button"
            className="gyg-btn-primary"
            onClick={() => {
              setShowForm(true);
              document
                .getElementById("vehicle-form")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <i className="fa-solid fa-plus"></i>
            Add Vehicle to Fleet
          </button>
        </div>
      </section>


      {/* BOOTSTRAP-STYLE DELETE CONFIRMATION MODAL */}
      {vehicleToDelete && (
        <div
          className="vehicle-delete-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setVehicleToDelete(null);
            }
          }}
        >
          <div
            className="vehicle-delete-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vehicle-delete-title"
            aria-describedby="vehicle-delete-description"
          >
            <div className="vehicle-delete-content">
              {/* Header: Icon left, Cross right */}
              <div className="vehicle-delete-header">
                <div className="vehicle-delete-icon">
                  <i className="fa-solid fa-trash-can"></i>
                </div>

                <button
                  type="button"
                  className="vehicle-delete-close"
                  aria-label="Close"
                  onClick={() => setVehicleToDelete(null)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              {/* Modal Body */}
              <div className="vehicle-delete-body">
                <h5 id="vehicle-delete-title">
                  Delete Vehicle?
                </h5>

                <p
                  id="vehicle-delete-description"
                  className="vehicle-delete-message"
                >
                  Are you sure you want to delete
                </p>

                <p className="vehicle-delete-name">
                  "{vehicleToDelete.name}"?
                </p>

                <p className="vehicle-delete-warning">
                  This action cannot be undone.
                </p>

                {/* Action Buttons */}
                <div className="vehicle-delete-actions">
                  <button
                    type="button"
                    className="vehicle-cancel-btn"
                    onClick={() => setVehicleToDelete(null)}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="vehicle-confirm-btn"
                    onClick={confirmDelete}
                    disabled={deleteId !== null}
                  >
                    <i className="fa-solid fa-trash-can"></i>
                    Delete Vehicle
                  </button>
                </div>
              </div>
            </div>
          </div>

          <style>{`
            .vehicle-delete-backdrop {
              position: fixed;
              inset: 0;
              z-index: 2000;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 20px;
              background: rgba(15, 23, 42, 0.58);
              backdrop-filter: blur(4px);
              -webkit-backdrop-filter: blur(4px);
              animation: vehicleBackdropIn 0.2s ease;
            }

            .vehicle-delete-dialog {
              width: 100%;
              max-width: 420px;
              margin: auto;
              animation: vehicleModalIn 0.22s ease;
            }

            .vehicle-delete-content {
              width: 100%;
              overflow: hidden;
              background: #ffffff;
              border: 1px solid #e8edf4;
              border-radius: 20px;
              box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
            }

            .vehicle-delete-header {
              width: 100%;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 16px;
              padding: 22px 22px 0;
              box-sizing: border-box;
            }

            .vehicle-delete-icon {
              width: 50px;
              height: 50px;
              min-width: 50px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 15px;
              background: #fff1f2;
              color: #dc2626;
              font-size: 21px;
            }

            .vehicle-delete-close {
              width: 36px;
              height: 36px;
              min-width: 36px;
              padding: 0;
              margin: 0;
              display: flex;
              align-items: center;
              justify-content: center;
              border: 1px solid #e2e8f0;
              border-radius: 50%;
              background: #f8fafc;
              color: #64748b;
              font-size: 19px;
              line-height: 1;
              cursor: pointer;
              transition: all 0.2s ease;
            }

            .vehicle-delete-close:hover {
              background: #fee2e2;
              border-color: #fecaca;
              color: #dc2626;
              transform: rotate(90deg);
            }

            .vehicle-delete-body {
              padding: 22px 24px 26px;
              text-align: center;
            }

            .vehicle-delete-body h5 {
              margin: 0 0 12px;
              color: #1a2b49;
              font-size: 23px;
              font-weight: 800;
              line-height: 1.3;
            }

            .vehicle-delete-message {
              margin: 0 0 5px;
              color: #64748b;
              font-size: 14px;
              line-height: 1.6;
            }

            .vehicle-delete-name {
              margin: 0 0 12px;
              color: #1a2b49;
              font-size: 15px;
              font-weight: 700;
              overflow-wrap: anywhere;
            }

            .vehicle-delete-warning {
              margin: 0 0 24px;
              color: #94a3b8;
              font-size: 12px;
            }

            .vehicle-delete-actions {
              display: flex;
              justify-content: center;
              align-items: center;
              flex-wrap: wrap;
              gap: 10px;
            }

            .vehicle-delete-actions button {
              min-height: 44px;
              padding: 10px 20px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              border-radius: 10px;
              font-size: 13px;
              font-weight: 700;
              cursor: pointer;
              transition: all 0.2s ease;
            }

            .vehicle-cancel-btn {
              color: #475569;
              background: #ffffff;
              border: 1px solid #dbe2ea;
            }

            .vehicle-cancel-btn:hover {
              background: #f1f5f9;
            }

            .vehicle-confirm-btn {
              color: #ffffff;
              background: #dc2626;
              border: 1px solid #dc2626;
            }

            .vehicle-confirm-btn:hover:not(:disabled) {
              background: #b91c1c;
              border-color: #b91c1c;
            }

            .vehicle-delete-actions button:disabled {
              opacity: 0.6;
              cursor: not-allowed;
            }

            @keyframes vehicleBackdropIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }

            @keyframes vehicleModalIn {
              from {
                opacity: 0;
                transform: translateY(12px) scale(0.97);
              }
              to {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }

            @media (max-width: 400px) {
              .vehicle-delete-header {
                padding: 18px 18px 0;
              }

              .vehicle-delete-body {
                padding: 20px 18px 22px;
              }

              .vehicle-delete-actions {
                flex-direction: column-reverse;
                align-items: stretch;
              }

              .vehicle-delete-actions button {
                width: 100%;
              }
            }

            @media (prefers-reduced-motion: reduce) {
              .vehicle-delete-backdrop,
              .vehicle-delete-dialog {
                animation: none;
              }
            }
          `}</style>
        </div>
      )}
      
    </div>
  );
}

export default Vehicle;