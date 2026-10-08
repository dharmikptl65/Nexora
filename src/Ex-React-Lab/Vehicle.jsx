import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Vehicle() {
  const apiurl = "https://6aabc293ea0e22daa6dc9561.mockapi.io/VehicleRental";

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [deleteId, setDeleteId] = useState(null);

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
    fetch(apiurl)
      .then((res) => res.json())
      .then((res) => {
        console.log("Vehicle =", res);
        setData(res);
        setLoading(false);
      });
  }, []);

  const handleSave = () => {
    if (
      formData.VehiclesName.trim() === "" ||
      formData.CustomersName.trim() === "" ||
      formData.BookingDate.trim() === "" ||
      formData.Payments.trim() === "" ||
      formData.Locations.trim() === "" ||
      formData.VehicalCategories.trim() === "" ||
      formData.VehicleImage.trim() === ""
    ) {
      setErrorMessage("Please fill all fields before saving.");
      return;
    }

    setErrorMessage("");

    fetch(apiurl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((newData) => {
        setData([...data, newData]);
        setShowForm(false);

        setFormData({
          VehiclesName: "",
          CustomersName: "",
          BookingDate: "",
          Payments: "",
          Locations: "",
          VehicalCategories: "",
          VehicleImage: "",
        });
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
      })
  };

  return (
    <>
      {/* =========================
          HERO
      ========================== */}
      <section className="bg-light py-4 py-md-5">
        <div className="container">
          <div
            className="rounded-4 overflow-hidden shadow-sm position-relative"
            style={{
              background:
                "linear-gradient(120deg, #101828 0%, #172033 55%, #0d6efd 150%)",
            }}
          >
            {/* BACKGROUND VIDEO */}
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                objectFit: "cover",
                zIndex: 0,
              }}
            >
              <source
                src="https://videos.pexels.com/video-files/27168265/12088929_2560_1440_25fps.mp4"
                type="video/mp4"
              />
            </video>

            {/* DARK OVERLAY */}
            <div
              className="position-absolute top-0 start-0 w-100 h-100"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,0,0,.78) 0%, rgba(0,0,0,.60) 35%, rgba(0,0,0,.40) 70%, rgba(38, 49, 146, 0.25) 100%)",
                zIndex: 1,
              }}
            ></div>

            <div
              className="row align-items-center g-0 position-relative"
              style={{ zIndex: 2 }}
            >
              {/* LEFT CONTENT */}
              <div className="col-12 col-lg-6">
                <div className="p-4 p-md-5">
                  <div className="mb-3">
                    <span className="badge bg-primary rounded-pill px-3 py-2">
                      <i className="fa-solid fa-car me-2"></i>
                      NEXORA VEHICLES
                    </span>
                  </div>

                  <h1 className="display-4 fw-bold text-white lh-1 mb-3">
                    Find a ride
                    <br />
                    <span className="text-info">for every journey.</span>
                  </h1>

                  <p className="text-white-50 mb-4">
                    Explore our vehicle collection and choose a ride that
                    matches your travel needs.
                  </p>

                  <div className="d-flex flex-wrap gap-2">
                    <a
                      href="#vehicle-collection"
                      className="btn btn-primary rounded-pill px-4 py-2"
                    >
                      Explore Vehicles
                      <i className="fa-solid fa-arrow-down ms-2"></i>
                    </a>
                  </div>

                  <div className="d-flex align-items-center gap-4 mt-4">
                    <div>
                      <h4 className="text-white fw-bold mb-0">
                        {loading ? "..." : data.length}
                      </h4>
                      <small className="text-white-50">Vehicles</small>
                    </div>

                    <div className="vr bg-secondary"></div>

                    <div>
                      <h4 className="text-white fw-bold mb-0">24/7</h4>
                      <small className="text-white-50">Support</small>
                    </div>

                    <div className="vr bg-secondary"></div>

                    <div>
                      <h4 className="text-white fw-bold mb-0">Easy</h4>
                      <small className="text-white-50">Booking</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          FEATURE STRIP
      ========================== */}
      <section className="bg-white border-bottom">
        <div className="container py-3">
          <div className="row g-0">
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center gap-3 py-2 px-3 border-end">
                <i className="fa-solid fa-car-side text-primary fs-4"></i>

                <div>
                  <small className="text-secondary d-block">FLEET</small>
                  <strong>Wide Selection</strong>
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center gap-3 py-2 px-3 border-end">
                <i className="fa-solid fa-location-dot text-success fs-4"></i>

                <div>
                  <small className="text-secondary d-block">LOCATION</small>
                  <strong>Multiple Areas</strong>
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center gap-3 py-2 px-3 border-end">
                <i className="fa-solid fa-key text-warning fs-4"></i>

                <div>
                  <small className="text-secondary d-block">RENTAL</small>
                  <strong>Simple Process</strong>
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center gap-3 py-2 px-3">
                <i className="fa-solid fa-headset text-info fs-4"></i>

                <div>
                  <small className="text-secondary d-block">SUPPORT</small>
                  <strong>Always Ready</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          VEHICLE COLLECTION
      ========================== */}
      <section id="vehicle-collection" className="bg-light py-5">
        <div className="container">
          {/* HEADER */}
          <div className="row align-items-end mb-4">
            <div className="col-12 col-lg-8">
              <span className="text-primary small fw-bold">
                EXPLORE OUR FLEET
              </span>

              <h2 className="fw-bold display-6 text-dark mt-2 mb-2">
                Pick your
                <span className="text-primary ms-2">perfect ride.</span>
              </h2>

              <p className="text-secondary mb-0">
                Select a vehicle and view all its rental details.
              </p>
            </div>

            <div className="col-12 col-lg-4 mt-3 mt-lg-0">
              <div className="d-flex justify-content-lg-end align-items-center gap-2">
                <span className="badge bg-white text-dark border rounded-pill px-3 py-2">
                  <i className="fa-solid fa-layer-group text-primary me-2"></i>
                  {loading ? "Loading..." : `${data.length} Vehicles`}
                </span>

                <button
                  className="btn btn-dark rounded-pill px-3 py-2"
                  onClick={() => setShowForm(!showForm)}
                >
                  <i
                    className={`fa-solid ${
                      showForm ? "fa-xmark" : "fa-plus"
                    } me-2`}
                  ></i>

                  {showForm ? "Close" : "Add Vehicle"}
                </button>
              </div>
            </div>
          </div>

          {/* =========================
              ADD FORM
          ========================== */}
          {showForm && (
            <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 mb-5">
              <div className="d-flex align-items-center gap-3 mb-4">
                <div className="bg-primary-subtle text-primary rounded-3 p-3">
                  <i className="fa-solid fa-car fs-5"></i>
                </div>

                <div>
                  <h4 className="fw-bold mb-1">Add New Vehicle</h4>

                  <p className="text-secondary mb-0">
                    Enter the vehicle information below.
                  </p>
                </div>
              </div>

              <div className="row g-3">
                {/* VEHICLE NAME */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Vehicle Name</label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-solid fa-car text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter vehicle name"
                      value={formData.VehiclesName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          VehiclesName: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* CUSTOMER */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Customer Name
                  </label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-solid fa-user text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter customer name"
                      value={formData.CustomersName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          CustomersName: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* DATE */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Booking Date</label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-regular fa-calendar text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter booking date"
                      value={formData.BookingDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          BookingDate: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* PAYMENT */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Payment</label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-solid fa-wallet text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter payment"
                      value={formData.Payments}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          Payments: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* LOCATION */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">Location</label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-solid fa-location-dot text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter location"
                      value={formData.Locations}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          Locations: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* CATEGORY */}
                <div className="col-12 col-md-6">
                  <label className="form-label fw-semibold">
                    Vehicle Category
                  </label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-solid fa-tags text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="SUV, Sedan, Luxury..."
                      value={formData.VehicalCategories}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          VehicalCategories: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {/* IMAGE */}
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Vehicle Image URL
                  </label>

                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <i className="fa-regular fa-image text-primary"></i>
                    </span>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="https://example.com/vehicle.jpg"
                      value={formData.VehicleImage}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          VehicleImage: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div
                    className="alert alert-danger alert-dismissible fade show"
                    role="alert"
                  >
                    <i className="fa-solid fa-circle-exclamation me-2"></i>
                    {errorMessage}

                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setErrorMessage("")}
                    ></button>
                  </div>
                )}

                {/* SAVE */}
                <div className="col-12 mt-3">
                  <button
                    type="button"
                    className="btn btn-success rounded-pill fs-5 px-5 text-center"
                    onClick={handleSave}
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================
              LOADING
          ========================== */}
          {loading && (
            <div className="text-center py-5">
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
          )}

          {/* =========================
              CARDS
          ========================== */}
          {!loading && data.length > 0 && (
            <div className="row g-3 g-md-4">
              {data.map((vehicle) => (
                <div className="col-6 col-md-4 col-lg-3" key={vehicle.id}>
                  <div className="card bg-white border h-100 shadow-sm overflow-hidden rounded-4">
                    {/* IMAGE */}
                    <div
                      className="position-relative bg-light"
                      style={{ height: "205px" }}
                    >
                      <img
                        src={vehicle.VehicleImage}
                        alt={vehicle.VehiclesName}
                        className="w-100 h-100"
                        style={{
                          objectFit: "cover",
                        }}
                      />

                      <span className="badge bg-white text-dark border position-absolute top-0 start-0 m-3 shadow-sm rounded-pill px-3 py-2">
                        <i className="fa-solid fa-car text-primary me-1"></i>

                        {vehicle.VehicalCategories || "Vehicle"}
                      </span>
                    </div>

                    {/* BODY */}
                    <div className="card-body p-3 p-md-4 d-flex flex-column">
                      <h5 className="fw-bold text-dark mb-2 text-truncate">
                        {vehicle.VehiclesName}
                      </h5>

                      <div className="d-flex align-items-center mb-3">
                        <i className="fa-solid fa-location-dot text-primary me-2"></i>

                        <small className="text-secondary text-truncate">
                          {vehicle.Locations || "Location not available"}
                        </small>
                      </div>

                      <div className="d-flex gap-2">
                        <Link
                          to={"/VehicleDetails/" + vehicle.id}
                          className="btn btn-primary"
                        >
                          View Details
                        </Link>

                        {deleteId === vehicle.id ? (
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

          {/* NO DATA */}
          {!loading && data.length === 0 && (
            <div className="bg-white border rounded-4 text-center py-5">
              <div className="bg-primary-subtle text-primary rounded-circle d-inline-flex p-4 mb-3">
                <i className="fa-solid fa-car fs-1"></i>
              </div>

              <h4 className="fw-bold text-dark">No vehicles available</h4>

              <p className="text-secondary mb-0">
                Add a vehicle to start building your fleet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* =========================
          SIMPLE INFO SECTION
      ========================== */}
      <section className="bg-white py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7">
              <span className="text-primary small fw-bold">
                DRIVE WITH CONFIDENCE
              </span>

              <h2 className="display-6 fw-bold text-dark mt-2 mb-3">
                The right vehicle
                <br />
                <span className="text-primary">changes the journey.</span>
              </h2>

              <p className="text-secondary mb-0">
                Browse the fleet, check the vehicle details and choose a ride
                that works for your plans.
              </p>
            </div>

            <div className="col-12 col-lg-5">
              <div className="bg-light border rounded-4 p-4">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="bg-primary text-white rounded-3 p-3">
                    <i className="fa-solid fa-route"></i>
                  </div>

                  <div>
                    <h5 className="fw-bold mb-1">Ready for the road</h5>

                    <small className="text-secondary">
                      Explore vehicles and start your journey.
                    </small>
                  </div>
                </div>

                <div className="border-top pt-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">Vehicles</span>

                    <strong>{loading ? "..." : data.length}</strong>
                  </div>

                  <div className="d-flex justify-content-between">
                    <span className="text-secondary">Availability</span>

                    <strong>24/7</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          CTA
      ========================== */}
      <section className="bg-dark py-5">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-8">
              <span className="text-info small fw-bold">YOUR NEXT JOURNEY</span>

              <h2 className="text-white fw-bold display-6 mt-2 mb-2">
                Choose your ride.
                <span className="text-info"> Hit the road.</span>
              </h2>

              <p className="text-white-50 mb-0">
                Find a vehicle that fits your journey.
              </p>
            </div>

            <div className="col-12 col-lg-4 text-lg-end">
              <a
                href="#vehicle-collection"
                className="btn btn-light rounded-pill px-4 py-3"
              >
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
