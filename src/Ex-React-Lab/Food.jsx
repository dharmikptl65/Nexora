import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";

function Food() {
  const apiurl = "https://dummyjson.com/recipes?limit=50";

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [selectedMealType, setSelectedMealType] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [gridCols, setGridCols] = useState(3); // 3-col spacious or 4-col compact
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("nexora_food_favs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  function toggleFavorite(id, e) {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("nexora_food_favs", JSON.stringify(next));
        window.dispatchEvent(new Event("nexora-favorites-updated"));
      } catch (err) {
        console.error("Storage error:", err);
      }
      return next;
    });
  }

  function fetchFood() {
    setLoading(true);
    setError("");

    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load recipes. Please try again.");
        }
        return res.json();
      })
      .then((res) => {
        if (!Array.isArray(res.recipes)) {
          throw new Error("Invalid recipe data received.");
        }
        setData(res.recipes);
      })
      .catch((err) => {
        console.log("Food Error =", err);
        setError(err.message || "Something went wrong. Please try again.");
        setData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetch(apiurl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load recipes. Please try again.");
        }
        return res.json();
      })
      .then((res) => {
        if (!Array.isArray(res.recipes)) {
          throw new Error("Invalid recipe data received.");
        }
        setData(res.recipes);
      })
      .catch((err) => {
        console.log("Food Error =", err);
        setError(err.message || "Something went wrong. Please try again.");
        setData([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [apiurl]);

  // Extract unique cuisines with recipe counts
  const cuisineList = useMemo(() => {
    const counts = {};
    data.forEach((item) => {
      if (item.cuisine) {
        counts[item.cuisine] = (counts[item.cuisine] || 0) + 1;
      }
    });
    const sorted = Object.keys(counts).sort();
    return ["All", ...sorted];
  }, [data]);

  // Filter and sort food
  const filteredFood = useMemo(() => {
    let result = data.filter((food) => {
      const name = (food.name || "").toLowerCase();
      const cuisine = (food.cuisine || "").toLowerCase();
      const tags = Array.isArray(food.tags) ? food.tags.join(" ").toLowerCase() : "";
      const ingredients = Array.isArray(food.ingredients) ? food.ingredients.join(" ").toLowerCase() : "";
      const q = search.toLowerCase();

      const matchesSearch = !q || name.includes(q) || cuisine.includes(q) || tags.includes(q) || ingredients.includes(q);
      const matchesCuisine = selectedCuisine === "All" || food.cuisine === selectedCuisine;
      const matchesDifficulty = selectedDifficulty === "All" || food.difficulty === selectedDifficulty;
      const matchesMealType = selectedMealType === "All" || (Array.isArray(food.mealType) && food.mealType.includes(selectedMealType));

      return matchesSearch && matchesCuisine && matchesDifficulty && matchesMealType;
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "rating") {
        return (b.rating || 0) - (a.rating || 0);
      }
      if (sortBy === "time-asc") {
        const timeA = (Number(a.prepTimeMinutes) || 0) + (Number(a.cookTimeMinutes) || 0);
        const timeB = (Number(b.prepTimeMinutes) || 0) + (Number(b.cookTimeMinutes) || 0);
        return timeA - timeB;
      }
      if (sortBy === "calories-asc") {
        return (a.caloriesPerServing || 0) - (b.caloriesPerServing || 0);
      }
      if (sortBy === "name-asc") {
        return (a.name || "").localeCompare(b.name || "");
      }
      return 0;
    });

    return result;
  }, [data, search, selectedCuisine, selectedDifficulty, selectedMealType, sortBy]);

  function resetFilters() {
    setSearch("");
    setSelectedCuisine("All");
    setSelectedDifficulty("All");
    setSelectedMealType("All");
    setSortBy("rating");
  }

  return (
    <div style={{ background: "var(--gyg-bg, #f7f9fc)", minHeight: "100vh" }}>
      {/* ========================================================
          HERO BANNER: GetYourGuide Visual Structure
      ======================================================== */}
      <section
        style={{
          background: "linear-gradient(180deg, #ffffff 0%, #f4f6fa 100%)",
          borderBottom: "1px solid var(--gyg-border, #e2e5eb)",
          padding: "48px 0 36px",
        }}
      >
        <div className="app-container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-7">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="gyg-pill gyg-pill-coral">
                  <i className="fa-solid fa-utensils"></i>
                  NEXORA / CULINARY EXPERIENCES
                </span>
                <span
                  className="gyg-pill gyg-pill-neutral d-none d-sm-inline-flex"
                  style={{ fontSize: "11px", fontWeight: 700 }}
                >
                  <i className="fa-solid fa-earth-americas text-primary me-1"></i>
                  World Flavors
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(32px, 4.5vw, 52px)",
                  fontWeight: 800,
                  color: "var(--gyg-navy, #1a2b49)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.03em",
                  marginBottom: "14px",
                }}
              >
                Discover & Cook <span style={{ color: "var(--gyg-coral, #ff5533)" }}>Exceptional Food.</span>
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  color: "var(--gyg-text-secondary, #586377)",
                  lineHeight: 1.7,
                  maxWidth: "560px",
                  marginBottom: "24px",
                }}
              >
                Browse chef-curated recipes from Italy, Asia, Mexico, and around the globe.
                Compare cooking times, difficulty levels, ingredients, and authentic flavors.
              </p>

              {/* GetYourGuide Hero Search Capsule */}
              <div
                className="p-2 bg-white rounded-pill d-flex align-items-center gap-2 shadow-sm border mb-3"
                style={{
                  maxWidth: "580px",
                  borderColor: "var(--gyg-border, #e2e5eb)",
                }}
              >
                <div className="ps-3 d-flex align-items-center text-muted">
                  <i className="fa-solid fa-magnifying-glass" style={{ color: "var(--gyg-coral)" }}></i>
                </div>
                <input
                  type="text"
                  placeholder="Search recipes, ingredients (e.g. Pasta, Tacos, Garlic)..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{
                    border: "none",
                    outline: "none",
                    fontSize: "14px",
                    width: "100%",
                    background: "transparent",
                    color: "var(--gyg-navy)",
                  }}
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="btn btn-sm text-muted border-0 p-1 me-1"
                    title="Clear search"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                )}
                <a
                  href="#recipe-grid"
                  className="gyg-btn-primary py-2 px-4 flex-shrink-0"
                  style={{ fontSize: "13px" }}
                >
                  Explore
                </a>
              </div>

              {/* Live Metric Badges */}
              <div className="d-flex flex-wrap align-items-center gap-3 pt-1">
                <span className="small text-muted fw-semibold">
                  <i className="fa-solid fa-circle-check text-success me-1"></i>
                  {loading ? "Loading..." : `${data.length} Tested Recipes`}
                </span>
                <span className="text-muted">•</span>
                <span className="small text-muted fw-semibold">
                  <i className="fa-solid fa-star text-warning me-1"></i>
                  Top Rated Cuisines
                </span>
                <span className="text-muted">•</span>
                <span className="small text-muted fw-semibold">
                  <i className="fa-solid fa-fire text-danger me-1"></i>
                  Calorie & Time Breakdown
                </span>
              </div>
            </div>

            {/* Hero Feature Highlight Box */}
            <div className="col-12 col-lg-5">
              <div
                className="p-4 p-md-4 rounded-4 position-relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #1a2b49 0%, #22375d 100%)",
                  color: "#ffffff",
                  boxShadow: "0 18px 40px rgba(26, 43, 73, 0.15)",
                }}
              >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--gyg-coral)",
                    }}
                  >
                    CHEF'S SELECTION
                  </span>
                  <span className="badge rounded-pill bg-white text-dark px-2 py-1 fw-bold" style={{ fontSize: "11px" }}>
                    ⭐ 4.9 Average
                  </span>
                </div>

                <h3 style={{ color: "#ffffff", fontWeight: 800, fontSize: "22px", marginBottom: "10px" }}>
                  Fresh Ingredients, Real Flavor
                </h3>

                <p style={{ color: "#c3cedd", fontSize: "13.5px", lineHeight: 1.6, marginBottom: "20px" }}>
                  Every recipe comes complete with step-by-step preparation guides,
                  exact ingredient lists, serving suggestions, and dietary metrics.
                </p>

                <div className="row g-2">
                  <div className="col-6">
                    <div
                      className="p-3 rounded-3"
                      style={{ background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.1)" }}
                    >
                      <div className="text-warning fw-bold fs-5">
                        {loading ? "..." : cuisineList.length - 1}
                      </div>
                      <div style={{ color: "#a6b2c4", fontSize: "12px", fontWeight: 600 }}>Cuisines Available</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <div
                      className="p-3 rounded-3"
                      style={{ background: "rgba(255, 255, 255, 0.08)", border: "1px solid rgba(255, 255, 255, 0.1)" }}
                    >
                      <div className="text-white fw-bold fs-5">
                        {favorites.length}
                      </div>
                      <div style={{ color: "#a6b2c4", fontSize: "12px", fontWeight: 600 }}>Saved Favorites</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          HORIZONTAL CUISINE PILL NAVIGATION (GetYourGuide Category Bar)
      ======================================================== */}
      <section className="bg-white border-bottom py-3 sticky-top" style={{ zIndex: 10, top: "72px" }}>
        <div className="app-container">
          <div className="d-flex align-items-center justify-content-between gap-3">
            {/* Scrollable Cuisine Pills */}
            <div className="gyg-scroll-pills flex-grow-1 align-items-center">
              <span className="text-muted small fw-bold text-uppercase me-1 d-none d-md-inline" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>
                Cuisines:
              </span>
              {cuisineList.map((cuisine) => {
                const isActive = selectedCuisine === cuisine;
                return (
                  <button
                    key={cuisine}
                    type="button"
                    onClick={() => setSelectedCuisine(cuisine)}
                    className="border-0 rounded-pill px-3 py-2 fw-bold text-nowrap transition-all"
                    style={{
                      fontSize: "12.5px",
                      background: isActive ? "var(--gyg-navy, #1a2b49)" : "#f1f3f7",
                      color: isActive ? "#ffffff" : "var(--gyg-text-primary, #1a2b49)",
                      boxShadow: isActive ? "0 4px 12px rgba(26, 43, 73, 0.2)" : "none",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {cuisine === "All" ? "All Cuisines" : cuisine}
                  </button>
                );
              })}
            </div>

            {/* Quick Reset if filters active */}
            {(selectedCuisine !== "All" || selectedDifficulty !== "All" || selectedMealType !== "All" || search) && (
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-sm btn-outline-secondary rounded-pill flex-shrink-0 px-3 fw-bold"
                style={{ fontSize: "11.5px" }}
              >
                <i className="fa-solid fa-rotate-left me-1"></i>
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          RECIPES COLLECTION SECTION
      ======================================================== */}
      <section id="recipe-grid" className="py-5">
        <div className="app-container">
          {/* Section Header & Interactive Controls Bar */}
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
            <div>
              <span className="gyg-section-kicker">CURATED CULINARY SELECTION</span>
              <h2 className="gyg-section-title" style={{ fontSize: "28px" }}>
                {selectedCuisine === "All" ? "All Recipes & Dishes" : `${selectedCuisine} Cuisine`}
              </h2>
              <p className="gyg-section-desc">
                {loading
                  ? "Loading delicious recipes..."
                  : `Showing ${filteredFood.length} recipe${filteredFood.length === 1 ? "" : "s"} with photos, instructions, and ingredients.`}
              </p>
            </div>

            {/* Filter Chips & Sort Controls */}
            <div className="d-flex flex-wrap align-items-center gap-2">
              {/* Difficulty Dropdown */}
              <select
                className="form-select form-select-sm fw-semibold rounded-pill px-3 py-2 border"
                style={{ width: "auto", fontSize: "13px", color: "var(--gyg-navy)", borderColor: "var(--gyg-border)" }}
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                aria-label="Filter by difficulty"
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
              </select>

              {/* Meal Type Dropdown */}
              <select
                className="form-select form-select-sm fw-semibold rounded-pill px-3 py-2 border"
                style={{ width: "auto", fontSize: "13px", color: "var(--gyg-navy)", borderColor: "var(--gyg-border)" }}
                value={selectedMealType}
                onChange={(e) => setSelectedMealType(e.target.value)}
                aria-label="Filter by meal type"
              >
                <option value="All">All Meal Types</option>
                <option value="Dinner">Dinner</option>
                <option value="Lunch">Lunch</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Dessert">Dessert</option>
                <option value="Snack">Snack</option>
              </select>

              {/* Sort By Dropdown */}
              <select
                className="form-select form-select-sm fw-semibold rounded-pill px-3 py-2 border"
                style={{ width: "auto", fontSize: "13px", color: "var(--gyg-navy)", borderColor: "var(--gyg-border)" }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort recipes"
              >
                <option value="rating">Top Rated ⭐</option>
                <option value="time-asc">Fastest Prep ⏱</option>
                <option value="calories-asc">Lowest Calories 🔥</option>
                <option value="name-asc">Name (A-Z)</option>
              </select>

              {/* Grid Density Toggle (3 Cols vs 4 Cols) */}
              <div className="btn-group btn-group-sm d-none d-xl-inline-flex" role="group" aria-label="Layout density">
                <button
                  type="button"
                  className={`btn ${gridCols === 3 ? "btn-dark" : "btn-outline-secondary"}`}
                  onClick={() => setGridCols(3)}
                  title="3 Columns (Large Image Cards)"
                >
                  <i className="fa-solid fa-table-cells-large"></i>
                </button>
                <button
                  type="button"
                  className={`btn ${gridCols === 4 ? "btn-dark" : "btn-outline-secondary"}`}
                  onClick={() => setGridCols(4)}
                  title="4 Columns (Compact Grid)"
                >
                  <i className="fa-solid fa-table-cells"></i>
                </button>
              </div>
            </div>
          </div>

          {/* Active Filter Badges */}
          {(selectedCuisine !== "All" || selectedDifficulty !== "All" || selectedMealType !== "All" || search) && (
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
              <span className="small text-muted fw-bold">Active filters:</span>
              {selectedCuisine !== "All" && (
                <span className="gyg-food-pill-badge" style={{ background: "#eef2f6", fontSize: "12px" }}>
                  Cuisine: {selectedCuisine}
                  <button type="button" className="btn-close ms-1" style={{ fontSize: "8px" }} onClick={() => setSelectedCuisine("All")}></button>
                </span>
              )}
              {selectedDifficulty !== "All" && (
                <span className="gyg-food-pill-badge" style={{ background: "#eef2f6", fontSize: "12px" }}>
                  Difficulty: {selectedDifficulty}
                  <button type="button" className="btn-close ms-1" style={{ fontSize: "8px" }} onClick={() => setSelectedDifficulty("All")}></button>
                </span>
              )}
              {selectedMealType !== "All" && (
                <span className="gyg-food-pill-badge" style={{ background: "#eef2f6", fontSize: "12px" }}>
                  Meal: {selectedMealType}
                  <button type="button" className="btn-close ms-1" style={{ fontSize: "8px" }} onClick={() => setSelectedMealType("All")}></button>
                </span>
              )}
              {search && (
                <span className="gyg-food-pill-badge" style={{ background: "#eef2f6", fontSize: "12px" }}>
                  Search: "{search}"
                  <button type="button" className="btn-close ms-1" style={{ fontSize: "8px" }} onClick={() => setSearch("")}></button>
                </span>
              )}
            </div>
          )}

          {/* Loading Indicator */}
          {loading && (
            <div className="text-center py-5">
              <div className="spinner-border" style={{ color: "var(--gyg-coral)", width: "2.8rem", height: "2.8rem" }}></div>
              <p className="text-muted mt-3 fw-semibold">Loading authentic recipes from DummyJSON...</p>
            </div>
          )}

          {/* Error Message */}
          {!loading && error && (
            <div className="alert alert-danger rounded-4 p-4 shadow-sm">
              <div className="d-flex align-items-center gap-3">
                <i className="fa-solid fa-triangle-exclamation fs-3"></i>
                <div className="flex-grow-1">
                  <h6 className="fw-bold mb-1">Error Loading Recipes</h6>
                  <p className="mb-0 text-muted small">{error}</p>
                </div>
                <button type="button" className="gyg-btn-primary py-2 px-4" onClick={fetchFood}>
                  Retry Fetch
                </button>
              </div>
            </div>
          )}

          {/* Empty Results */}
          {!loading && !error && filteredFood.length === 0 && (
            <div className="gyg-card text-center p-5 rounded-4 shadow-sm">
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: "70px", height: "70px", background: "#fef2f2", color: "var(--gyg-coral)" }}
              >
                <i className="fa-solid fa-utensils fs-2"></i>
              </div>
              <h4 style={{ fontWeight: 800, color: "var(--gyg-navy)" }}>No Recipes Found</h4>
              <p className="text-secondary mb-4" style={{ maxWidth: "460px", margin: "0 auto 20px" }}>
                We couldn't find any recipes matching your current filters and search keywords.
              </p>
              <button type="button" className="gyg-btn-primary" onClick={resetFilters}>
                <i className="fa-solid fa-rotate-left"></i>
                Clear All Filters
              </button>
            </div>
          )}

          {/* ========================================================
              GETYOURGUIDE RECIPE IMAGE CARDS GRID
          ======================================================== */}
          {!loading && !error && filteredFood.length > 0 && (
            <div className="row g-4">
              {filteredFood.map((food) => {
                const totalTime =
                  (Number(food.prepTimeMinutes) || 0) +
                  (Number(food.cookTimeMinutes) || 0);
                const isFav = favorites.includes(food.id);
                const colClass = gridCols === 4 ? "col-12 col-sm-6 col-lg-4 col-xl-3" : "col-12 col-md-6 col-lg-4";

                return (
                  <div className={colClass} key={food.id}>
                    <div className="gyg-food-card">
                      {/* Media Container with Image, Badges & Overlays */}
                      <div className="gyg-food-card-media">
                        <img
                          src={food.image}
                          alt={food.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src =
                              "https://placehold.co/600x400/1a2b49/ffffff?text=Delicious+Recipe";
                          }}
                        />

                        {/* Soft Gradient Overlay for text contrast */}
                        <div className="gyg-food-card-gradient" />

                        {/* Top-Left: Cuisine Badge */}
                        <div className="position-absolute top-0 start-0 m-3 z-2">
                          <span className="gyg-food-pill-badge">
                            <i className="fa-solid fa-globe text-primary me-1"></i>
                            {food.cuisine || "International"}
                          </span>
                        </div>

                        {/* Top-Right: Favorite Button */}
                        <button
                          type="button"
                          className={`gyg-favorite-btn ${isFav ? "active" : ""}`}
                          aria-label={isFav ? "Remove from favorites" : "Save recipe"}
                          title={isFav ? "Saved to favorites" : "Save to favorites"}
                          onClick={(e) => toggleFavorite(food.id, e)}
                        >
                          <i className={`fa-heart ${isFav ? "fa-solid" : "fa-regular"}`}></i>
                        </button>

                        {/* Bottom-Left: Total Time Badge */}
                        <div className="position-absolute bottom-0 start-0 m-3 z-2">
                          <span className="gyg-food-pill-dark">
                            <i className="fa-regular fa-clock text-warning me-1"></i>
                            {totalTime > 0 ? `${totalTime} min` : "Quick Meal"}
                          </span>
                        </div>

                        {/* Bottom-Right: Calories Badge */}
                        <div className="position-absolute bottom-0 end-0 m-3 z-2">
                          <span className="gyg-food-pill-dark">
                            <i className="fa-solid fa-fire text-danger me-1"></i>
                            {food.caloriesPerServing || 250} cal
                          </span>
                        </div>
                      </div>

                      {/* Card Body with GetYourGuide Visual Structure */}
                      <div className="gyg-food-card-body">
                        {/* Subtitle / Category Strip */}
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: 800,
                              letterSpacing: "0.06em",
                              textTransform: "uppercase",
                              color: "var(--gyg-coral, #ff5533)",
                            }}
                          >
                            {Array.isArray(food.mealType) ? food.mealType[0] : "Recipe"} • {food.difficulty || "Easy"}
                          </span>

                          <span style={{ fontSize: "11.5px", color: "var(--gyg-text-secondary)", fontWeight: 600 }}>
                            <i className="fa-solid fa-user-group me-1" style={{ color: "var(--gyg-text-muted)" }}></i>
                            {food.servings || 4} servings
                          </span>
                        </div>

                        {/* Recipe Title (Clamped 2 lines) */}
                        <h3 className="gyg-food-title" title={food.name}>
                          <Link
                            to={`/FoodDetails/${food.id}`}
                            style={{ color: "inherit", textDecoration: "none" }}
                          >
                            {food.name}
                          </Link>
                        </h3>

                        {/* Ingredients Preview Chips */}
                        {Array.isArray(food.ingredients) && food.ingredients.length > 0 && (
                          <div className="d-flex flex-wrap gap-1 mb-3" style={{ maxHeight: "48px", overflow: "hidden" }}>
                            {food.ingredients.slice(0, 3).map((ing, idx) => (
                              <span key={idx} className="gyg-tag-chip">
                                {ing}
                              </span>
                            ))}
                            {food.ingredients.length > 3 && (
                              <span className="gyg-tag-chip text-muted">
                                +{food.ingredients.length - 3} more
                              </span>
                            )}
                          </div>
                        )}

                        {/* Rating Row (GetYourGuide Star Strip) */}
                        <div className="d-flex align-items-center justify-content-between mb-3 mt-auto">
                          <div className="d-flex align-items-center gap-1">
                            <div className="gyg-rating">
                              <i className="fa-solid fa-star text-warning"></i>
                              <span className="fw-bold" style={{ color: "var(--gyg-navy)" }}>
                                {food.rating || "4.8"}
                              </span>
                            </div>
                            <span className="small text-muted" style={{ fontSize: "12px" }}>
                              ({food.reviewCount || 35} reviews)
                            </span>
                          </div>

                          <div className="small text-muted" style={{ fontSize: "12px" }}>
                            Prep: <strong className="text-dark">{food.prepTimeMinutes || 10}m</strong>
                          </div>
                        </div>

                        {/* Card Action Footer */}
                        <div
                          className="pt-3 border-top d-flex align-items-center justify-content-between"
                          style={{ borderColor: "var(--gyg-border-subtle, #f1f3f7)" }}
                        >
                          <div className="d-flex flex-column">
                            <span style={{ fontSize: "11px", color: "var(--gyg-text-muted)", textTransform: "uppercase", fontWeight: 700 }}>
                              Cooking Time
                            </span>
                            <span style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--gyg-navy)" }}>
                              {food.cookTimeMinutes || 15} mins
                            </span>
                          </div>

                          <Link
                            to={`/FoodDetails/${food.id}`}
                            className="gyg-btn-primary"
                            style={{
                              padding: "8px 18px",
                              fontSize: "13px",
                              borderRadius: "9999px",
                            }}
                          >
                            View Recipe
                            <i className="fa-solid fa-arrow-right ms-1"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ========================================================
          BOTTOM PROMOTIONAL BANNER
      ======================================================== */}
      <section
        className="py-5"
        style={{
          background: "var(--gyg-navy, #1a2b49)",
          color: "#ffffff",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="app-container text-center">
          <span
            className="gyg-pill gyg-pill-coral mb-3"
            style={{ background: "rgba(255, 85, 51, 0.2)", color: "#ff5533" }}
          >
            CULINARY DISCOVERY
          </span>

          <h2
            style={{
              fontSize: "clamp(26px, 3.5vw, 40px)",
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              marginBottom: "12px",
            }}
          >
            Taste the world with <span style={{ color: "var(--gyg-coral)" }}>Nexora.</span>
          </h2>

          <p
            style={{
              color: "#c3cedd",
              maxWidth: "560px",
              margin: "0 auto 24px",
              lineHeight: 1.7,
              fontSize: "15px",
            }}
          >
            Explore diverse international recipes, save your personal favorites, and
            create unforgettable culinary moments at home.
          </p>

          <div className="d-flex justify-content-center gap-3">
            <a href="#recipe-grid" className="gyg-btn-primary">
              Browse All Recipes
              <i className="fa-solid fa-arrow-up"></i>
            </a>
            <Link to="/" className="gyg-btn-outline" style={{ borderColor: "rgba(255, 255, 255, 0.3)", color: "#ffffff" }}>
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Food;
