
import React, { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

function ElectronicsDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [success, setSuccess] = useState("");
  const [imageIndex, setImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);

  const apiurl = "https://dummyjson.com/products/" + id;

  // FETCH PRODUCT DETAILS
  const fetchProduct = () => {
    setLoading(true);
    setError("");
    setProduct(null);
    setImageIndex(0);
    setImageError(false);

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? "Product not found."
              : "Unable to load product details. Please try again."
          );
        }

        return res.json();
      })
      .then((result) => {
        if (!result || !result.id || !result.title) {
          throw new Error("Product information is unavailable.");
        }

        setProduct(result);
      })
      .catch((err) => {
        setError(err.message || "Something went wrong.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // DELETE PRODUCT
  const handleDelete = () => {
    if (!product || deleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete " + product.title + "?"
    );

    if (!confirmed) return;

    setDeleting(true);
    setDeleteError("");
    setSuccess("");

    fetch(apiurl, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to delete product. Please try again.");
        }

        return res.json();
      })
      .then((result) => {
        if (result.isDeleted === false) {
          throw new Error("The product could not be deleted.");
        }

        setSuccess("Delete request completed successfully.");

        // DummyJSON simulates deletion; it does not permanently
        // remove the product from its original database.
        navigate("/Electronics", {
          state: {
            message:
              "Delete request completed. DummyJSON is a demo API, so the product may appear again after refreshing.",
          },
        });
      })
      .catch((err) => {
        setDeleteError(err.message || "Unable to delete product.");
      })
      .finally(() => {
        setDeleting(false);
      });
  };

  // PRODUCT IMAGE
  const images =
    product && Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product && product.thumbnail
        ? [product.thumbnail]
        : [];

  const currentImage = images[imageIndex] || product?.thumbnail;

  return (
    <div className="bg-light min-vh-100">
      {/* PAGE HEADER */}
      <section className="bg-white border-bottom">
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-8">
              <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
                <i className="fa-solid fa-laptop me-2"></i>
                NEXORA / PRODUCT DETAILS
              </span>

              <h1 className="display-4 fw-bold mb-3">
                Product <span className="text-primary">Details.</span>
              </h1>

              <p className="lead text-secondary mb-0">
                Explore product information, pricing, availability and
                specifications.
              </p>
            </div>

            <div className="col-12 col-lg-4 text-lg-end">
              <Link
                to="/Electronics"
                className="btn btn-outline-dark rounded-pill px-4 py-2"
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Back to Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main className="container py-5">
        {/* LOADING */}
        {loading && (
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-secondary mt-3 mb-0">
                Loading product details...
              </p>
            </div>
          </div>
        )}

        {/* API ERROR */}
        {!loading && error && (
          <div className="card border-0 shadow-sm">
            <div className="card-body text-center p-4 p-md-5">
              <i className="fa-solid fa-triangle-exclamation text-danger fs-1 mb-3"></i>

              <h3 className="fw-bold">Unable to Load Product</h3>

              <p className="text-secondary">{error}</p>

              <div className="d-flex flex-wrap justify-content-center gap-2">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={fetchProduct}
                >
                  <i className="fa-solid fa-rotate-right me-2"></i>
                  Try Again
                </button>

                <Link to="/Electronics" className="btn btn-outline-secondary">
                  Back to Electronics
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCT DETAILS */}
        {!loading && !error && product && (
          <>
            {success && (
              <div className="alert alert-success" role="alert">
                {success}
              </div>
            )}

            {deleteError && (
              <div className="alert alert-danger" role="alert">
                <i className="fa-solid fa-circle-exclamation me-2"></i>
                {deleteError}
              </div>
            )}

            <div className="card border-0 shadow-sm overflow-hidden">
              <div className="row g-0">
                {/* PRODUCT IMAGE */}
                <div className="col-12 col-lg-5">
                  <div className="bg-white h-100 p-3 p-md-4">
                    <div className="bg-light rounded-4 d-flex align-items-center justify-content-center p-3">
                      {!imageError && currentImage ? (
                        <img
                          src={currentImage}
                          alt={product.title}
                          className="img-fluid"
                          style={{
                            height: "380px",
                            width: "100%",
                            objectFit: "contain",
                          }}
                          onError={() => setImageError(true)}
                        />
                      ) : (
                        <div
                          className="d-flex flex-column align-items-center justify-content-center text-secondary"
                          style={{ height: "380px" }}
                        >
                          <i className="fa-solid fa-image fs-1 mb-3"></i>
                          <span>Image unavailable</span>
                        </div>
                      )}
                    </div>

                    {images.length > 1 && (
                      <div className="d-flex flex-wrap gap-2 mt-3">
                        {images.map((img, index) => (
                          <button
                            type="button"
                            key={img + index}
                            className={`btn border p-1 ${
                              imageIndex === index
                                ? "border-primary border-2"
                                : "border-secondary-subtle"
                            }`}
                            onClick={() => {
                              setImageIndex(index);
                              setImageError(false);
                            }}
                            aria-label={"Show product image " + (index + 1)}
                          >
                            <img
                              src={img}
                              alt=""
                              style={{
                                width: "55px",
                                height: "55px",
                                objectFit: "contain",
                              }}
                              onError={(e) => {
                                e.currentTarget.style.visibility = "hidden";
                              }}
                            />
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="mt-3">
                      <span className="badge bg-primary-subtle text-primary text-wrap">
                        {product.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* PRODUCT INFORMATION */}
                <div className="col-12 col-lg-7">
                  <div className="card-body p-4 p-md-5">
                    <span className="text-secondary small fw-bold">
                      PRODUCT INFORMATION
                    </span>

                    <h2 className="display-6 fw-bold mt-2 mb-3">
                      {product.title}
                    </h2>

                    <p className="text-secondary">
                      Brand: <strong className="text-dark">{product.brand || "N/A"}</strong>
                    </p>

                    <div className="d-flex flex-wrap gap-2 mb-4">
                      <span className="badge text-bg-warning p-2">
                        <i className="fa-solid fa-star me-2"></i>
                        {product.rating ?? "N/A"} Rating
                      </span>

                      <span
                        className={`badge p-2 ${
                          product.stock > 0
                            ? "text-bg-success"
                            : "text-bg-danger"
                        }`}
                      >
                        <i className="fa-solid fa-circle-check me-2"></i>
                        {product.availabilityStatus ||
                          (product.stock > 0 ? "In Stock" : "Out of Stock")}
                      </span>
                    </div>

                    <div className="border-bottom pb-4 mb-4">
                      <div className="text-secondary small mb-1">
                        Current Price
                      </div>

                      <h2 className="text-primary fw-bold mb-1">
                        ₹{Math.round(Number(product.price) * 85).toLocaleString("en-IN")}
                      </h2>

                      <p className="text-success small mb-0">
                        {product.discountPercentage ?? 0}% discount available
                      </p>

                      <small className="text-secondary">
                        Approximate INR conversion using ₹85 per USD; not a
                        live exchange rate.
                      </small>
                    </div>

                    <h5 className="fw-bold">Description</h5>

                    <p className="text-secondary mb-4">
                      {product.description || "No description available."}
                    </p>

                    {/* PRODUCT STATS */}
                    <div className="row g-3 mb-4">
                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <small className="text-secondary d-block">
                            STOCK
                          </small>
                          <h5 className="fw-bold mt-2 mb-0">
                            {product.stock ?? "N/A"}
                          </h5>
                        </div>
                      </div>

                      <div className="col-6 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <small className="text-secondary d-block">
                            MIN ORDER
                          </small>
                          <h5 className="fw-bold mt-2 mb-0">
                            {product.minimumOrderQuantity ?? "N/A"}
                          </h5>
                        </div>
                      </div>

                      <div className="col-12 col-md-4">
                        <div className="bg-light rounded-3 p-3 h-100">
                          <small className="text-secondary d-block">
                            SKU
                          </small>
                          <div className="fw-bold mt-2 text-break">
                            {product.sku || "N/A"}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SHIPPING AND WARRANTY */}
                    <div className="border rounded-3 p-3 mb-4">
                      <div className="d-flex gap-3 mb-3">
                        <i className="fa-solid fa-truck text-primary fs-5"></i>
                        <div>
                          <div className="fw-semibold">Shipping</div>
                          <small className="text-secondary">
                            {product.shippingInformation || "Information unavailable"}
                          </small>
                        </div>
                      </div>

                      <div className="d-flex gap-3 mb-3">
                        <i className="fa-solid fa-shield-halved text-primary fs-5"></i>
                        <div>
                          <div className="fw-semibold">Warranty</div>
                          <small className="text-secondary">
                            {product.warrantyInformation || "Information unavailable"}
                          </small>
                        </div>
                      </div>

                      <div className="d-flex gap-3">
                        <i className="fa-solid fa-rotate-left text-primary fs-5"></i>
                        <div>
                          <div className="fw-semibold">Return Policy</div>
                          <small className="text-secondary">
                            {product.returnPolicy || "Information unavailable"}
                          </small>
                        </div>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="d-flex flex-column flex-sm-row gap-2">
                      <Link
                        to="/Electronics"
                        className="btn btn-dark px-4 py-3"
                      >
                        <i className="fa-solid fa-arrow-left me-2"></i>
                        Back to Collection
                      </Link>

                      <button
                        type="button"
                        className="btn btn-outline-danger px-4 py-3"
                        onClick={handleDelete}
                        disabled={deleting}
                      >
                        {deleting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2"></span>
                            Deleting...
                          </>
                        ) : (
                          <>
                            <i className="fa-solid fa-trash me-2"></i>
                            Delete Product
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-secondary small mt-3 mb-0">
                      Note: DummyJSON is a demo API. Deletion is simulated and
                      may not persist after refreshing the page.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* BOTTOM INFORMATION */}
            <div className="row g-3 mt-3">
              <div className="col-12 col-md-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">
                    <i className="fa-solid fa-box-open text-primary fs-3 mb-3"></i>
                    <h5 className="fw-bold">Product Availability</h5>
                    <p className="text-secondary small mb-0">
                      Review stock and availability information from the API.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">
                    <i className="fa-solid fa-truck-fast text-primary fs-3 mb-3"></i>
                    <h5 className="fw-bold">Shipping Details</h5>
                    <p className="text-secondary small mb-0">
                      View the shipping information provided for this product.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body p-4">
                    <i className="fa-solid fa-circle-info text-primary fs-3 mb-3"></i>
                    <h5 className="fw-bold">Product Information</h5>
                    <p className="text-secondary small mb-0">
                      Check brand, price, rating, warranty and other available
                      information.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default ElectronicsDetails;
