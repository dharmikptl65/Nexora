import { useEffect, useState } from "react";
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

  useEffect(() => {
    fetch(apiurl, {
      method: "GET",
    })
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, [apiurl]);

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?",
    );
    if (!confirmDelete) return;

    setDeleteLoading(true);

    fetch(apiurl, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        navigate("/Vehicle", {
          replace: true,
        });
      })
      .catch((err) => {
        console.log(err);
        setDeleteLoading(false);
      });
  };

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
        setData(updatedData);
        setShowEditForm(false);
      })
      .catch((error) => {
        console.log("Update Error =", error);
      });
  };

  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center py-5"
        style={{ minHeight: "80vh", background: "var(--gyg-bg, #f7f9fc)" }}
      >
        <div className="text-center">
          <div
            className="spinner-border text-primary"
            role="status"
            style={{ width: "3rem", height: "3rem" }}
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-3 mb-0">Loading vehicle details...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh", padding: "40px 0 70px" }}>
      <div className="app-container">
        {/* Breadcrumb Navigation */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
          <div className="d-flex align-items-center gap-2" style={{ fontSize: "13px", color: "var(--gyg-text-secondary)" }}>
            <Link to="/" style={{ color: "var(--gyg-navy)", fontWeight: 600 }}>Home</Link>
            <i className="fa-solid fa-chevron-right" style={{ fontSize: "10px", color: "var(--gyg-text-muted)" }}></i>
            <Link to="/Vehicle" style={{ color: "var(--gyg-navy)", fontWeight: 600 }}>Vehicle Fleet</Link>
            <i className="fa-solid fa-chevron-right" style={{ fontSize: "10px", color: "var(--gyg-text-muted)" }}></i>
            <span style={{ color: "var(--gyg-coral)", fontWeight: 700 }}>{data.VehiclesName || "Vehicle Details"}</span>
          </div>

          <Link to="/Vehicle" className="gyg-btn-outline" style={{ padding: "8px 16px", fontSize: "13px" }}>
            <i className="fa-solid fa-arrow-left"></i>
            Back to Fleet
          </Link>
        </div>

        {/* Edit Form Modal/Card */}
        {showEditForm && (
          <div className="gyg-card p-4 p-md-5 mb-5" style={{ borderRadius: "20px" }}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <span className="gyg-pill gyg-pill-coral mb-2">EDIT VEHICLE</span>
                <h3 style={{ fontSize: "22px", fontWeight: 800, color: "var(--gyg-navy)", margin: 0 }}>
                  Update Vehicle Information
                </h3>
              </div>
              <button
                type="button"
                className="btn btn-close"
                onClick={() => setShowEditForm(false)}
                aria-label="Close"
              ></button>
            </div>

            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="gyg-label">Vehicle Name</label>
                <input
                  type="text"
                  name="VehiclesName"
                  value={formData.VehiclesName}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="gyg-label">Vehicle Category</label>
                <input
                  type="text"
                  name="VehicalCategories"
                  value={formData.VehicalCategories}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="gyg-label">Customer Name</label>
                <input
                  type="text"
                  name="CustomersName"
                  value={formData.CustomersName}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="gyg-label">Booking Date</label>
                <input
                  type="date"
                  name="BookingDate"
                  value={formData.BookingDate}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="gyg-label">Location</label>
                <input
                  type="text"
                  name="Locations"
                  value={formData.Locations}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>

              <div className="col-12 col-md-6">
                <label className="gyg-label">Rental Rate / Payments</label>
                <input
                  type="text"
                  name="Payments"
                  value={formData.Payments}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>

              <div className="col-12">
                <label className="gyg-label">Vehicle Image URL</label>
                <input
                  type="url"
                  name="VehicleImage"
                  value={formData.VehicleImage}
                  onChange={handleChange}
                  className="gyg-input"
                />
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <button type="button" className="gyg-btn-primary" onClick={handleUpdate}>
                <i className="fa-solid fa-floppy-disk"></i> Save Changes
              </button>
              <button type="button" className="gyg-btn-outline" onClick={() => setShowEditForm(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Main Details Showcase */}
        <div className="gyg-card overflow-hidden" style={{ borderRadius: "24px" }}>
          <div className="row g-0">
            {/* Left Media Column */}
            <div className="col-12 col-lg-6">
              <div
                className="position-relative h-100"
                style={{
                  minHeight: "480px",
                  background: "var(--gyg-navy)",
                }}
              >
                <img
                  src={data.VehicleImage || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80"}
                  alt={data.VehiclesName || "Vehicle"}
                  className="w-100 h-100"
                  style={{
                    objectFit: "cover",
                    minHeight: "480px",
                    display: "block",
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80";
                  }}
                />

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(26,43,73,0.92) 0%, rgba(26,43,73,0.15) 50%, rgba(26,43,73,0.3) 100%)",
                  }}
                />

                <div className="position-absolute top-0 start-0 m-3 d-flex gap-2">
                  <span className="gyg-pill gyg-pill-coral" style={{ background: "rgba(255,255,255,0.95)" }}>
                    <i className="fa-solid fa-car"></i>
                    {data.VehicalCategories || "Vehicle"}
                  </span>
                  <span className="gyg-pill gyg-pill-teal" style={{ background: "rgba(255,255,255,0.95)" }}>
                    <i className="fa-solid fa-circle-check"></i>
                    AVAILABLE
                  </span>
                </div>

                <div className="position-absolute bottom-0 start-0 end-0 p-4 text-white">
                  {data.Locations && (
                    <span className="gyg-pill gyg-pill-neutral mb-2" style={{ background: "rgba(255,255,255,0.2)", color: "#ffffff" }}>
                      <i className="fa-solid fa-location-dot me-1"></i>
                      {data.Locations}
                    </span>
                  )}

                  <h2
                    style={{
                      fontSize: "clamp(26px, 3.4vw, 38px)",
                      fontWeight: 800,
                      color: "#ffffff",
                      letterSpacing: "-0.03em",
                      margin: "6px 0 4px",
                    }}
                  >
                    {data.VehiclesName}
                  </h2>

                  <div style={{ color: "#d0d9e5", fontSize: "14px" }}>
                    <span>Nexora Fleet</span>
                    <span className="mx-2">•</span>
                    <span>{data.VehicalCategories}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Information Column */}
            <div className="col-12 col-lg-6">
              <div className="p-4 p-md-5 d-flex flex-column h-100">
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
                  <div>
                    <span className="gyg-section-kicker">RENTAL DETAILS</span>
                    <h3 style={{ fontSize: "24px", fontWeight: 800, color: "var(--gyg-navy)", margin: 0 }}>
                      Vehicle Specifications
                    </h3>
                  </div>

                  <div className="gyg-rating" style={{ fontSize: "14px", background: "var(--gyg-surface-subtle)", padding: "6px 14px", borderRadius: "9999px" }}>
                    <i className="fa-solid fa-star"></i>
                    <strong style={{ color: "var(--gyg-navy)" }}>4.9</strong>
                    <span className="gyg-rating-count">(Fleet rating)</span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="row g-3 mb-4">
                  <div className="col-12 col-sm-6">
                    <div className="p-3 rounded-3" style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "11.5px", fontWeight: 700 }}>
                        MODEL & NAME
                      </small>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--gyg-navy)", marginTop: "2px" }}>
                        {data.VehiclesName || "-"}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 rounded-3" style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "11.5px", fontWeight: 700 }}>
                        CATEGORY
                      </small>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--gyg-navy)", marginTop: "2px" }}>
                        {data.VehicalCategories || "-"}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 rounded-3" style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "11.5px", fontWeight: 700 }}>
                        ASSIGNED CUSTOMER
                      </small>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--gyg-navy)", marginTop: "2px" }}>
                        {data.CustomersName || "-"}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 rounded-3" style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "11.5px", fontWeight: 700 }}>
                        BOOKING DATE
                      </small>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--gyg-navy)", marginTop: "2px" }}>
                        {data.BookingDate || "-"}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 rounded-3" style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "11.5px", fontWeight: 700 }}>
                        PICKUP LOCATION
                      </small>
                      <div style={{ fontWeight: 700, fontSize: "15px", color: "var(--gyg-navy)", marginTop: "2px" }}>
                        {data.Locations || "-"}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-sm-6">
                    <div className="p-3 rounded-3" style={{ background: "var(--gyg-surface-subtle, #f1f4f8)" }}>
                      <small style={{ color: "var(--gyg-text-muted)", fontSize: "11.5px", fontWeight: 700 }}>
                        RENTAL RATE
                      </small>
                      <div style={{ fontWeight: 800, fontSize: "17px", color: "var(--gyg-coral)", marginTop: "2px" }}>
                        {data.Payments || "-"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action Card */}
                <div className="mt-auto pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3" style={{ borderColor: "var(--gyg-border)" }}>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="gyg-btn-primary"
                      onClick={handleEdit}
                    >
                      <i className="fa-solid fa-pen-to-square"></i>
                      Edit Vehicle
                    </button>

                    <button
                      type="button"
                      className="btn d-inline-flex align-items-center gap-2"
                      style={{
                        background: "#fff1f1",
                        color: "#dc2626",
                        border: "1px solid #fecaca",
                        borderRadius: "9999px",
                        fontWeight: 700,
                        fontSize: "14px",
                        padding: "10px 18px",
                      }}
                      onClick={handleDelete}
                      disabled={deleteLoading}
                    >
                      {deleteLoading ? (
                        <span className="spinner-border spinner-border-sm"></span>
                      ) : (
                        <i className="fa-regular fa-trash-can"></i>
                      )}
                      Delete
                    </button>
                  </div>

                  <Link to="/Vehicle" className="gyg-btn-outline">
                    <i className="fa-solid fa-arrow-left"></i>
                    Back to Fleet
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VehicleDetails;
