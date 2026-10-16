import { useEffect, useState } from "react";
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
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const apiurl = "https://dummyjson.com/products/" + id;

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
  }, [apiurl]);

  const handleDelete = () => {
    if (!product || deleting) return;

    setDeleteError("");
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!product || deleting) return;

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
        setShowDeleteModal(false);

        navigate("/Electronics", {
          state: {
            message:
              "Delete request completed. DummyJSON is a demo API, so the product may appear again after refreshing.",
          },
        });
      })
      .catch((err) => {
        setDeleteError(err.message || "Unable to delete product.");
        setShowDeleteModal(false);
      })
      .finally(() => {
        setDeleting(false);
      });
  };

  const images =
    product && Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : product && product.thumbnail
      ? [product.thumbnail]
      : [];

  const currentImage = images[imageIndex] || product?.thumbnail;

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
          {/* Breadcrumb Navigation */}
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
                to="/Electronics"
                style={{ color: "var(--gyg-navy)", fontWeight: 600 }}
              >
                Electronics
              </Link>
              <i
                className="fa-solid fa-chevron-right"
                style={{
                  fontSize: "10px",
                  color: "var(--gyg-text-muted)",
                }}
              ></i>
              <span
                style={{ color: "var(--gyg-coral)", fontWeight: 700 }}
              >
                {product?.title || "Product Details"}
              </span>
            </div>

            <Link
              to="/Electronics"
              className="gyg-btn-outline"
              style={{ padding: "8px 16px", fontSize: "13px" }}
            >
              <i className="fa-solid fa-arrow-left"></i>
              Back to Collection
            </Link>
          </div>

          {/* Loading */}
          {loading && (
            <div className="gyg-card text-center py-5">
              <div
                className="spinner-border text-primary"
                style={{ width: "2.5rem", height: "2.5rem" }}
              ></div>
              <p className="text-muted mt-3">
                Loading product details...
              </p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="gyg-card text-center p-5">
              <i className="fa-solid fa-triangle-exclamation text-danger fs-1 mb-3"></i>
              <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>
                Unable to Load Product
              </h4>
              <p className="text-secondary mb-4">{error}</p>
              <div className="d-flex justify-content-center gap-2">
                <button
                  type="button"
                  className="gyg-btn-primary"
                  onClick={fetchProduct}
                >
                  <i className="fa-solid fa-rotate-right"></i> Try Again
                </button>
                <Link to="/Electronics" className="gyg-btn-outline">
                  Back to Electronics
                </Link>
              </div>
            </div>
          )}

          {/* Product Details Card */}
          {!loading && !error && product && (
            <>
              {success && (
                <div className="alert alert-success rounded-3 mb-3">
                  <i className="fa-solid fa-circle-check me-2"></i>
                  {success}
                </div>
              )}

              {deleteError && (
                <div className="alert alert-danger rounded-3 mb-3">
                  <i className="fa-solid fa-circle-exclamation me-2"></i>
                  {deleteError}
                </div>
              )}

              <div
                className="gyg-card overflow-hidden"
                style={{ borderRadius: "24px" }}
              >
                <div className="row g-0">
                  {/* Media Showcase */}
                  <div
                    className="col-12 col-lg-5 border-end"
                    style={{ borderColor: "var(--gyg-border)" }}
                  >
                    <div className="p-4 p-md-5 d-flex flex-column h-100">
                      <div
                        className="rounded-4 d-flex align-items-center justify-content-center position-relative mb-3"
                        style={{
                          background: "#ffffff",
                          border: "1px solid var(--gyg-border-subtle)",
                          height: "360px",
                          overflow: "hidden",
                        }}
                      >
                        {!imageError && currentImage ? (
                          <img
                            src={currentImage}
                            alt={product.title}
                            style={{
                              maxHeight: "90%",
                              maxWidth: "90%",
                              objectFit: "contain",
                            }}
                            onError={() => setImageError(true)}
                          />
                        ) : (
                          <div className="text-center text-muted">
                            <i className="fa-solid fa-image fs-1 mb-2"></i>
                            <div>Image unavailable</div>
                          </div>
                        )}

                        <span
                          className="gyg-pill gyg-pill-neutral position-absolute top-0 start-0 m-3"
                          style={{
                            fontSize: "11px",
                            background: "rgba(255,255,255,0.9)",
                          }}
                        >
                          {product.category}
                        </span>

                        {product.discountPercentage && (
                          <span
                            className="gyg-pill gyg-pill-coral position-absolute top-0 end-0 m-3"
                            style={{ fontSize: "11px" }}
                          >
                            -{Math.round(product.discountPercentage)}% OFF
                          </span>
                        )}
                      </div>

                      {/* Thumbnail Selector */}
                      {images.length > 1 && (
                        <div className="d-flex flex-wrap gap-2 justify-content-center">
                          {images.map((img, index) => (
                            <button
                              type="button"
                              key={img + index}
                              className="btn p-1 rounded-3"
                              style={{
                                border:
                                  imageIndex === index
                                    ? "2px solid var(--gyg-coral)"
                                    : "1px solid var(--gyg-border)",
                                width: "56px",
                                height: "56px",
                                background: "#ffffff",
                                overflow: "hidden",
                              }}
                              onClick={() => {
                                setImageIndex(index);
                                setImageError(false);
                              }}
                            >
                              <img
                                src={img}
                                alt={`Thumbnail ${index + 1}`}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "contain",
                                }}
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Information Details */}
                  <div className="col-12 col-lg-7">
                    <div className="p-4 p-md-5 d-flex flex-column h-100">
                      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                        <span
                          className="gyg-pill gyg-pill-coral py-0 px-2"
                          style={{ fontSize: "11px" }}
                        >
                          {product.brand || "Electronics"}
                        </span>

                        <div
                          className="gyg-rating"
                          style={{
                            fontSize: "14px",
                            background: "var(--gyg-surface-subtle)",
                            padding: "5px 12px",
                            borderRadius: "9999px",
                          }}
                        >
                          <i className="fa-solid fa-star"></i>
                          <strong style={{ color: "var(--gyg-navy)" }}>
                            {product.rating}
                          </strong>
                          <span className="gyg-rating-count">
                            (Verified rating)
                          </span>
                        </div>
                      </div>

                      <h2
                        style={{
                          fontSize: "clamp(24px, 3.2vw, 34px)",
                          fontWeight: 800,
                          color: "var(--gyg-navy)",
                          letterSpacing: "-0.03em",
                          margin: "6px 0 16px",
                        }}
                      >
                        {product.title}
                      </h2>

                      {/* Price banner */}
                      <div
                        className="p-3 rounded-3 mb-4 d-flex align-items-baseline gap-3"
                        style={{
                          background: "var(--gyg-surface-subtle, #f1f4f8)",
                        }}
                      >
                        <div>
                          <span className="gyg-price-label">Price</span>
                          <div
                            style={{
                              fontSize: "28px",
                              fontWeight: 800,
                              color: "var(--gyg-coral)",
                            }}
                          >
                            ${Number(product.price).toFixed(2)}
                          </div>
                        </div>

                        {product.discountPercentage && (
                          <div
                            style={{
                              color: "var(--gyg-text-muted)",
                              fontSize: "13px",
                            }}
                          >
                            Regular price:{" "}
                            <del>
                              $
                              {(
                                product.price /
                                (1 - product.discountPercentage / 100)
                              ).toFixed(2)}
                            </del>
                          </div>
                        )}
                      </div>

                      <p
                        style={{
                          color: "var(--gyg-text-secondary)",
                          fontSize: "15px",
                          lineHeight: 1.7,
                          marginBottom: "24px",
                        }}
                      >
                        {product.description}
                      </p>

                      {/* Specs Grid */}
                      <div className="row g-2 mb-4">
                        <div className="col-6 col-sm-4">
                          <div
                            className="p-2 border rounded-2"
                            style={{ borderColor: "var(--gyg-border)" }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11px",
                                fontWeight: 700,
                              }}
                            >
                              STOCK
                            </small>
                            <div
                              style={{
                                fontWeight: 600,
                                fontSize: "13px",
                                color: "var(--gyg-navy)",
                              }}
                            >
                              {product.stock || 0} in stock
                            </div>
                          </div>
                        </div>

                        <div className="col-6 col-sm-4">
                          <div
                            className="p-2 border rounded-2"
                            style={{ borderColor: "var(--gyg-border)" }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11px",
                                fontWeight: 700,
                              }}
                            >
                              WARRANTY
                            </small>
                            <div
                              style={{
                                fontWeight: 600,
                                fontSize: "13px",
                                color: "var(--gyg-navy)",
                              }}
                            >
                              {product.warrantyInformation || "1 Year"}
                            </div>
                          </div>
                        </div>

                        <div className="col-6 col-sm-4">
                          <div
                            className="p-2 border rounded-2"
                            style={{ borderColor: "var(--gyg-border)" }}
                          >
                            <small
                              style={{
                                color: "var(--gyg-text-muted)",
                                fontSize: "11px",
                                fontWeight: 700,
                              }}
                            >
                              SHIPPING
                            </small>
                            <div
                              style={{
                                fontWeight: 600,
                                fontSize: "13px",
                                color: "var(--gyg-navy)",
                              }}
                            >
                              {product.shippingInformation || "Free Shipping"}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div
                        className="mt-auto pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-3"
                        style={{ borderColor: "var(--gyg-border)" }}
                      >
                        <Link to="/Electronics" className="gyg-btn-outline">
                          <i className="fa-solid fa-arrow-left"></i>
                          Back to Collection
                        </Link>

                        <button
                          type="button"
                          onClick={handleDelete}
                          disabled={deleting}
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
                        >
                          <i className="fa-regular fa-trash-can"></i>
                          Delete Product
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {showDeleteModal && product && (
        <div
          className="electronics-delete-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !deleting) {
              setShowDeleteModal(false);
            }
          }}
        >
          <div
            className="electronics-delete-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="electronics-delete-title"
            aria-describedby="electronics-delete-description"
          >
            <div className="electronics-delete-content">
              {/* Modal Header */}
              <div className="electronics-delete-header">
                <div className="electronics-delete-icon">
                  <i className="fa-solid fa-trash-can"></i>
                </div>

                <button
                  type="button"
                  className="electronics-delete-close"
                  aria-label="Close"
                  disabled={deleting}
                  onClick={() => setShowDeleteModal(false)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>

              {/* Modal Body */}
              <div className="electronics-delete-body">
                <h5 id="electronics-delete-title">Delete Product?</h5>

                <p
                  id="electronics-delete-description"
                  className="electronics-delete-message"
                >
                  Are you sure you want to delete this product?
                </p>

                <p className="electronics-delete-name">
                  "{product.title}"
                </p>

                <p className="electronics-delete-warning">
                  This action cannot be undone.
                </p>

                <div className="electronics-delete-actions">
                  <button
                    type="button"
                    className="electronics-cancel-btn"
                    disabled={deleting}
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    className="electronics-confirm-btn"
                    onClick={confirmDelete}
                    disabled={deleting}
                  >
                    {deleting ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      <i className="fa-solid fa-trash-can"></i>
                    )}
                    {deleting ? "Deleting..." : "Delete Product"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL CSS */}
      <style>{`
        .electronics-delete-backdrop {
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
          animation: electronicsBackdropIn 0.2s ease;
        }

        .electronics-delete-dialog {
          width: 100%;
          max-width: 420px;
          margin: auto;
          animation: electronicsModalIn 0.22s ease;
        }

        .electronics-delete-content {
          width: 100%;
          overflow: hidden;
          box-sizing: border-box;
          background: #ffffff;
          border: 1px solid #e8edf4;
          border-radius: 20px;
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.24);
        }

        .electronics-delete-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 22px 22px 0;
          box-sizing: border-box;
        }

        .electronics-delete-icon {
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

        .electronics-delete-close {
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

        .electronics-delete-close:hover:not(:disabled) {
          background: #fee2e2;
          border-color: #fecaca;
          color: #dc2626;
          transform: rotate(90deg);
        }

        .electronics-delete-close:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .electronics-delete-body {
          padding: 22px 24px 26px;
          text-align: center;
        }

        .electronics-delete-body h5 {
          margin: 0 0 12px;
          color: #1a2b49;
          font-size: 23px;
          font-weight: 800;
          line-height: 1.3;
        }

        .electronics-delete-message {
          margin: 0 0 5px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.6;
        }

        .electronics-delete-name {
          margin: 0 0 12px;
          color: #1a2b49;
          font-size: 15px;
          font-weight: 700;
          overflow-wrap: anywhere;
        }

        .electronics-delete-warning {
          margin: 0 0 24px;
          color: #94a3b8;
          font-size: 12px;
        }

        .electronics-delete-actions {
          display: flex;
          justify-content: center;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .electronics-delete-actions button {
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

        .electronics-cancel-btn {
          color: #475569;
          background: #ffffff;
          border: 1px solid #dbe2ea;
        }

        .electronics-cancel-btn:hover:not(:disabled) {
          background: #f1f5f9;
        }

        .electronics-confirm-btn {
          color: #ffffff;
          background: #dc2626;
          border: 1px solid #dc2626;
        }

        .electronics-confirm-btn:hover:not(:disabled) {
          background: #b91c1c;
          border-color: #b91c1c;
        }

        .electronics-delete-actions button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @keyframes electronicsBackdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes electronicsModalIn {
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
          .electronics-delete-header {
            padding: 18px 18px 0;
          }

          .electronics-delete-body {
            padding: 20px 18px 22px;
          }

          .electronics-delete-actions {
            flex-direction: column-reverse;
            align-items: stretch;
          }

          .electronics-delete-actions button {
            width: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .electronics-delete-backdrop,
          .electronics-delete-dialog {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}

export default ElectronicsDetails;