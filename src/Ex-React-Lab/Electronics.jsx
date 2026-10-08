import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Electronics() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const urls = [
      "https://dummyjson.com/products/category/smartphones",
      "https://dummyjson.com/products/category/laptops",
      "https://dummyjson.com/products/category/tablets",
      "https://dummyjson.com/products/category/mobile-accessories",
    ];

    Promise.all(
      urls.map((url) =>
        fetch(url).then((res) => {
          if (!res.ok) {
            throw new Error("Something went wrong");
          }

          return res.json();
        }),
      ),
    )
      .then((results) => {
        const allProducts = results.flatMap((result) => result.products);

        const shuffledProducts = [...allProducts]
          .sort(() => Math.random() - 0.5)
          .slice(0, 20)
          .map((product) => ({
            ...product,
            selectedImage:
              product.images[Math.floor(Math.random() * product.images.length)],
          }));

        setData(shuffledProducts);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-light min-vh-100">
      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section className="container py-5">
        <div className="row align-items-center g-5">
          {/* LEFT CONTENT */}
          <div className="col-12 col-lg-7">
            <span className="badge bg-dark px-3 py-2 mb-3">
              NEXORA / TECHNOLOGY
            </span>

            <h1 className="display-3 fw-bold text-dark mb-3">
              Discover Better Tech.
            </h1>

            <p className="lead text-secondary mb-4">
              Explore smartphones, laptops, tablets and accessories from a
              dynamic product collection powered by API data.
            </p>

            <div className="d-flex flex-wrap gap-2">
              <a href="#products" className="btn btn-dark px-4 py-3">
                Explore Products
                <i className="fa-solid fa-arrow-down ms-2"></i>
              </a>

              <span className="border bg-white text-dark rounded-pill px-4 py-3 d-flex align-items-center">
                <i className="fa-solid fa-bolt text-warning me-2"></i>
                Dynamic API Data
              </span>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="col-12 col-lg-5">
            <div className="bg-dark text-white rounded-4 p-4 p-md-5 shadow-lg">
              <p className="small text-uppercase text-secondary mb-2">
                Product Discovery
              </p>

              <h2 className="fw-bold mb-4">
                Find.
                <br />
                Compare.
                <br />
                Explore.
              </h2>

              <div className="row g-3">
                <div className="col-6">
                  <div className="border border-secondary rounded-3 p-3 h-100">
                    <h3 className="fw-bold mb-1">4</h3>
                    <small className="text-secondary">Categories</small>
                  </div>
                </div>

                <div className="col-6">
                  <div className="border border-secondary rounded-3 p-3 h-100">
                    <h3 className="fw-bold mb-1">20</h3>
                    <small className="text-secondary">Products</small>
                  </div>
                </div>

                <div className="col-12">
                  <div className="bg-white text-dark rounded-3 p-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-semibold">API Connected</span>

                      <span className="badge text-bg-success">LIVE</span>
                    </div>

                    <small className="text-secondary">
                      Powered by DummyJSON
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CATEGORY SECTION
      ===================================================== */}
      <section className="container pb-5">
        <div className="row g-3">
          <div className="col-6 col-md-3">
            <div className="bg-white border rounded-3 p-4 text-center h-100 shadow-sm">
              <i className="fa-solid fa-mobile-screen-button fs-3 text-primary mb-3"></i>

              <h5 className="fw-bold">Smartphones</h5>

              <p className="text-secondary small mb-0">Mobile devices</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="bg-white border rounded-3 p-4 text-center h-100 shadow-sm">
              <i className="fa-solid fa-laptop fs-3 text-primary mb-3"></i>

              <h5 className="fw-bold">Laptops</h5>

              <p className="text-secondary small mb-0">Powerful computers</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="bg-white border rounded-3 p-4 text-center h-100 shadow-sm">
              <i className="fa-solid fa-tablet-screen-button fs-3 text-primary mb-3"></i>

              <h5 className="fw-bold">Tablets</h5>

              <p className="text-secondary small mb-0">Portable screens</p>
            </div>
          </div>

          <div className="col-6 col-md-3">
            <div className="bg-white border rounded-3 p-4 text-center h-100 shadow-sm">
              <i className="fa-solid fa-headphones fs-3 text-primary mb-3"></i>

              <h5 className="fw-bold">Accessories</h5>

              <p className="text-secondary small mb-0">Useful add-ons</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PRODUCTS SECTION
      ===================================================== */}
      <section id="products" className="container py-5">
        {/* SECTION HEADER */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <p className="text-uppercase text-primary small fw-bold mb-2">
              Product Collection
            </p>

            <h2 className="display-6 fw-bold mb-2">Explore the latest tech.</h2>

            <p className="text-secondary mb-0">
              Discover smartphones, laptops, tablets and accessories.
            </p>
          </div>

          {!loading && (
            <span className="badge bg-dark px-3 py-2">
              {data.length} Products
            </span>
          )}
        </div>

        {/* =====================================================
            BOOTSTRAP LOADER
        ===================================================== */}
        {loading && (
          <div className="d-flex flex-column justify-content-center align-items-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>

            <p className="text-secondary mt-3 mb-0">Loading products...</p>
          </div>
        )}

        {/* =====================================================
            PRODUCT LIST
        ===================================================== */}
        {!loading && (
          <div className="row g-3 g-md-4">
            {data.map((ele) => (
              <div className="col-6 col-md-4 col-lg-3" key={ele.id}>
                <div className="card border-0 shadow-sm h-100 overflow-hidden">
                  {/* PRODUCT IMAGE */}
                  <div className="bg-white">
                    <img
                      src={ele.selectedImage}
                      alt={ele.title}
                      className="img-fluid w-100"
                    />
                  </div>

                  {/* PRODUCT INFO */}
                  <div className="card-body d-flex flex-column">
                    {/* CATEGORY */}
                    <div className="mb-2">
                      <span className="badge text-bg-light border">
                        {ele.category}
                      </span>
                    </div>

                    {/* TITLE */}
                    <h5 className="card-title fw-bold">{ele.title}</h5>

                    {/* BRAND */}
                    <p className="text-secondary small mb-3">
                      {ele.brand || "Electronics"}
                    </p>

                    {/* PRICE + RATING */}
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="fw-bold fs-5">
                        ₹{Math.round(ele.price * 85)}
                      </span>

                      <span className="badge text-bg-warning">
                        <i className="fa-solid fa-star me-1"></i>
                        {ele.rating}
                      </span>
                    </div>

                    {/* DETAILS BUTTON */}
                    <Link
                      to={"/Electronicsdetails/" + ele.id}
                      state={{ product: ele }}
                      className="btn btn-dark w-100 mt-auto"
                    >
                      View Details
                      <i className="fa-solid fa-arrow-right ms-2"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* =====================================================
          WHY SECTION
      ===================================================== */}
      <section className="bg-dark text-white py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            {/* LEFT */}
            <div className="col-12 col-lg-5">
              <p className="text-info text-uppercase small fw-bold">
                Why Explore With Nexora?
              </p>

              <h2 className="display-6 fw-bold">
                Everything you need to discover tech.
              </h2>

              <p className="text-secondary mt-3">
                Browse a dynamic collection of electronics fetched directly from
                an API.
              </p>
            </div>

            {/* RIGHT */}
            <div className="col-12 col-lg-7">
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <div className="border border-secondary rounded-3 p-4 h-100">
                    <i className="fa-solid fa-bolt text-info fs-4 mb-3"></i>

                    <h5 className="fw-bold">Dynamic</h5>

                    <p className="text-secondary small mb-0">
                      Product data is loaded dynamically using API requests.
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div className="border border-secondary rounded-3 p-4 h-100">
                    <i className="fa-solid fa-layer-group text-info fs-4 mb-3"></i>

                    <h5 className="fw-bold">Variety</h5>

                    <p className="text-secondary small mb-0">
                      Explore multiple technology categories in one place.
                    </p>
                  </div>
                </div>

                <div className="col-12 col-md-4">
                  <div className="border border-secondary rounded-3 p-4 h-100">
                    <i className="fa-solid fa-circle-check text-info fs-4 mb-3"></i>

                    <h5 className="fw-bold">Simple</h5>

                    <p className="text-secondary small mb-0">
                      Clean interface designed for quick product discovery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA SECTION
      ===================================================== */}
      <section className="container py-5">
        <div className="bg-white border rounded-4 shadow-sm p-4 p-md-5 text-center">
          <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2 mb-3">
            <i className="fa-solid fa-microchip me-2"></i>
            NEXORA TECHNOLOGY
          </span>

          <h2 className="display-6 fw-bold">Find your next device.</h2>

          <p className="text-secondary mx-auto mb-4">
            Browse our complete technology collection and discover something
            new.
          </p>

          <a href="#products" className="btn btn-dark px-4 py-3">
            Browse Products
            <i className="fa-solid fa-arrow-up ms-2"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Electronics;
