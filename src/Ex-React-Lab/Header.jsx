import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const profileRef = useRef(null);

  const user = localStorage.getItem("signupUser");

  let userData = null;

  if (user) {
    try {
      userData = JSON.parse(user);
    } catch {
      userData = null;
    }
  }

  const fullName = userData
    ? `${userData.firstName || ""} ${userData.lastName || ""}`.trim()
    : "";

  const firstInitial = userData?.firstName
    ? userData.firstName.charAt(0).toUpperCase()
    : "U";

  const getSavedCount = () => {
    try {
      const favorites = JSON.parse(
        localStorage.getItem("nexora_food_favs") || "[]"
      );

      return Array.isArray(favorites) ? favorites.length : 0;
    } catch {
      return 0;
    }
  };

  const [savedCount, setSavedCount] = useState(getSavedCount);

  useEffect(() => {
    const updateFavorites = () => {
      setSavedCount(getSavedCount());
    };

    window.addEventListener("storage", updateFavorites);
    window.addEventListener("nexora-favorites-updated", updateFavorites);

    updateFavorites();

    return () => {
      window.removeEventListener("storage", updateFavorites);
      window.removeEventListener(
        "nexora-favorites-updated",
        updateFavorites
      );
    };
  }, []);

  useEffect(() => {
    setShowSearch(false);
    setShowProfile(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(path + "/")
    );
  };

  const searchItems = [
    {
      name: "Products & Shop",
      description: "Browse products, tech gear & everyday essentials",
      path: "/Products",
      keywords: "products shop shopping cart store buy gear shoes headphones",
      icon: "fa-bag-shopping",
      badge: "Shop",
      category: "Store",
    },
    {
      name: "Electronics Marketplace",
      description: "Explore laptops, smartphones, tablets & accessories",
      path: "/Electronics",
      keywords: "electronics laptop mobile phone gadgets tech computers",
      icon: "fa-laptop",
      badge: "Tech",
      category: "Gadgets",
    },
    {
      name: "Food & Recipes",
      description: "Discover global cuisines, authentic dishes & cooking times",
      path: "/Food",
      keywords: "food recipe recipes cooking kitchen meal dinner lunch cuisine",
      icon: "fa-utensils",
      badge: "Culinary",
      category: "Experiences",
    },
    {
      name: "Vehicle Management",
      description: "Explore car rentals, fleet inventory & customer records",
      path: "/Vehicle",
      keywords: "vehicle vehicles car rental fleet autos drive",
      icon: "fa-car",
      badge: "Rentals",
      category: "Transport",
    },
    {
      name: "Students CRUD",
      description: "Manage academic records, roll numbers & SPI scores",
      path: "/Crud",
      keywords: "student students crud records directory grades college",
      icon: "fa-user-graduate",
      badge: "Database",
      category: "Education",
    },
    {
      name: "Community Hub",
      description: "Connect with creators, developers & platform members",
      path: "/Community",
      keywords: "community users forum network developers",
      icon: "fa-users",
      badge: "Community",
      category: "Network",
    },
    {
      name: "Admin Dashboard",
      description: "Live analytics, total records & external API distribution",
      path: "/Admin",
      keywords: "dashboard admin statistics analytics metrics charts",
      icon: "fa-chart-pie",
      badge: "Analytics",
      category: "Operations",
    },
    {
      name: "Discover Home",
      description: "Explore the full Nexora platform experiences",
      path: "/",
      keywords: "home discover main explore welcome",
      icon: "fa-compass",
      badge: "Home",
      category: "Overview",
    },
  ];

  const filteredItems = searchItems.filter((item) => {
    const text =
      `${item.name} ${item.description} ${item.keywords} ${item.category}`.toLowerCase();

    return text.includes(search.trim().toLowerCase());
  });

  const handleSearchSelect = (item) => {
    navigate(item.path);
    setSearch("");
    setShowSearch(false);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("signupUser");
    setShowProfile(false);
    setMobileMenuOpen(false);
    navigate("/", { replace: true });
  };

  useEffect(() => {
    function handleClickOutside(event) {
      const clickedInsideDesktopSearch =
        searchRef.current?.contains(event.target);

      const clickedInsideMobileSearch =
        mobileSearchRef.current?.contains(event.target);

      if (!clickedInsideDesktopSearch && !clickedInsideMobileSearch) {
        setShowSearch(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const renderSearchResults = () => (
    <div className="gyg-autocomplete-dropdown">
      <div className="d-flex align-items-center justify-content-between px-2 py-1 mb-2 border-bottom">
        <span className="gyg-search-heading">
          {search.trim() ? "Search Results" : "Top Categories & Links"}
        </span>

        <span className="gyg-pill gyg-pill-coral py-0 px-2 gyg-results-count">
          {filteredItems.length} available
        </span>
      </div>

      {filteredItems.length > 0 ? (
        filteredItems.map((item) => (
          <button
            type="button"
            key={item.path}
            className="gyg-autocomplete-item"
            onClick={() => handleSearchSelect(item)}
          >
            <div className="gyg-autocomplete-icon">
              <i className={`fa-solid ${item.icon}`}></i>
            </div>

            <div className="flex-grow-1" style={{ minWidth: 0 }}>
              <div className="d-flex align-items-center flex-wrap gap-2">
                <span className="gyg-result-title">{item.name}</span>

                <span className="gyg-pill gyg-pill-neutral py-0 px-1 gyg-result-badge">
                  {item.badge}
                </span>
              </div>

              <span className="d-block text-truncate gyg-result-description">
                {item.description}
              </span>
            </div>

            <i className="fa-solid fa-chevron-right gyg-result-arrow"></i>
          </button>
        ))
      ) : (
        <div className="text-center py-4 px-3">
          <i className="fa-solid fa-magnifying-glass fs-3 text-muted mb-2"></i>

          <div className="fw-bold" style={{ color: "var(--gyg-navy)" }}>
            No results found
          </div>

          <small className="text-muted">
            Try searching with another keyword.
          </small>
        </div>
      )}
    </div>
  );

  return (
    <>
      <style>{`
        .gyg-header-root {
          position: sticky;
          top: 0;
          z-index: 1030;
          background: #fff;
          border-bottom: 1px solid var(--gyg-border, #e2e5eb);
          box-shadow: 0 2px 10px rgba(26, 43, 73, 0.04);
        }

        .gyg-header-primary {
          min-height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .gyg-brand-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none !important;
          flex-shrink: 0;
        }

        .gyg-brand-symbol {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, #ff5533, #ea3b16);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 19px;
          box-shadow: 0 4px 12px rgba(255, 85, 51, 0.22);
          transition: transform .2s ease;
        }

        .gyg-brand-link:hover .gyg-brand-symbol {
          transform: scale(1.05);
        }

        .gyg-brand-title {
          font-size: 24px;
          font-weight: 800;
          letter-spacing: -.04em;
          color: var(--gyg-navy, #1a2b49);
          line-height: 1;
        }

        .gyg-brand-title span {
          color: var(--gyg-coral, #ff5533);
        }

        .gyg-segmented-search {
          position: relative;
          flex: 1 1 480px;
          max-width: 480px;
          min-width: 0;
          display: flex;
          align-items: center;
          background: white;
          border: 1.5px solid #d5d9e2;
          border-radius: 9999px;
          padding: 4px 5px 4px 16px;
          box-shadow: 0 2px 8px rgba(26, 43, 73, .04);
          transition: border-color .2s, box-shadow .2s;
        }

        .gyg-segmented-search:focus-within {
          border-color: var(--gyg-coral, #ff5533);
          box-shadow: 0 0 0 3px rgba(255, 85, 51, .12);
        }

        .gyg-search-segment-input {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .gyg-search-segment-input input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          box-shadow: none;
          font-size: 13.5px;
          font-weight: 500;
          color: var(--gyg-navy, #1a2b49);
          background: transparent;
        }

        .gyg-search-segment-input input::placeholder {
          color: var(--gyg-text-muted, #8c97a8);
          font-weight: 400;
        }

        .gyg-search-divider {
          width: 1px;
          height: 24px;
          background: #e2e5eb;
          margin: 0 8px;
          flex-shrink: 0;
        }

        .gyg-search-segment-badge {
          align-items: center;
          gap: 6px;
          padding: 4px 8px;
          color: var(--gyg-text-secondary, #586377);
          font-size: 12px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
        }

        .gyg-search-btn-circle {
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 0;
          border-radius: 50%;
          background: var(--gyg-coral, #ff5533);
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: background .18s, transform .18s;
        }

        .gyg-search-btn-circle:hover {
          background: var(--gyg-coral-hover, #e04424);
          transform: scale(1.04);
        }

        .gyg-autocomplete-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          background: white;
          border: 1px solid var(--gyg-border, #e2e5eb);
          border-radius: 16px;
          box-shadow: 0 20px 48px rgba(26, 43, 73, .16);
          padding: 10px;
          max-height: min(400px, 65vh);
          overflow-y: auto;
          z-index: 1060;
        }

        .gyg-search-heading {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: .08em;
          color: var(--gyg-text-muted, #8c97a8);
          text-transform: uppercase;
        }

        .gyg-results-count {
          font-size: 10px;
        }

        .gyg-autocomplete-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          text-align: left;
          cursor: pointer;
          transition: background .15s;
        }

        .gyg-autocomplete-item:hover,
        .gyg-autocomplete-item:focus-visible {
          background: var(--gyg-surface-subtle, #f1f4f8);
          outline: none;
        }

        .gyg-autocomplete-icon {
          width: 36px;
          height: 36px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: var(--gyg-coral-subtle, #fff1ed);
          color: var(--gyg-coral, #ff5533);
          font-size: 14px;
        }

        .gyg-result-title {
          color: var(--gyg-navy, #1a2b49);
          font-size: 13.5px;
          font-weight: 700;
        }

        .gyg-result-badge {
          font-size: 9px;
        }

        .gyg-result-description {
          color: var(--gyg-text-secondary, #586377);
          font-size: 11.5px;
        }

        .gyg-result-arrow {
          color: var(--gyg-text-muted, #8c97a8);
          font-size: 11px;
          flex-shrink: 0;
        }

        .gyg-utility-group {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .gyg-utility-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 8px 12px;
          border: 1px solid transparent;
          border-radius: 9999px;
          background: transparent;
          color: var(--gyg-navy, #1a2b49);
          font-size: 13px;
          font-weight: 600;
          text-decoration: none !important;
          cursor: pointer;
          white-space: nowrap;
          transition: background .16s;
        }

        .gyg-utility-btn:hover {
          background: var(--gyg-surface-subtle, #f1f4f8);
          color: var(--gyg-navy, #1a2b49);
        }

        .gyg-badge-count {
          min-width: 17px;
          height: 17px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 2px 5px;
          border-radius: 9999px;
          background: var(--gyg-coral, #ff5533);
          color: white;
          font-size: 10px;
          font-weight: 800;
          line-height: 1;
        }

        .gyg-user-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 7px;
          border: 1.5px solid var(--gyg-border, #e2e5eb);
          border-radius: 9999px;
          background: white;
          color: var(--gyg-navy, #1a2b49);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .gyg-user-pill:hover {
          border-color: var(--gyg-navy, #1a2b49);
          background: var(--gyg-surface-subtle, #f1f4f8);
        }

        .gyg-user-avatar {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--gyg-navy, #1a2b49);
          color: white;
          font-size: 12px;
          font-weight: 800;
        }

        .gyg-profile-wrapper {
          position: relative;
        }

        .gyg-profile-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: min(280px, calc(100vw - 24px));
          background: white;
          border: 1px solid var(--gyg-border, #e2e5eb);
          border-radius: 16px;
          box-shadow: 0 18px 42px rgba(26, 43, 73, .16);
          padding: 16px;
          z-index: 1060;
        }

        .gyg-category-ribbon {
          border-top: 1px solid var(--gyg-border-subtle, #edf0f5);
          background: white;
          padding: 6px 0;
        }

        .gyg-category-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 15px;
          border: 1px solid transparent;
          border-radius: 9999px;
          color: var(--gyg-text-secondary, #586377);
          font-size: 13px;
          font-weight: 600;
          text-decoration: none !important;
          white-space: nowrap;
          transition: background .15s, color .15s;
        }

        .gyg-category-link:hover {
          color: var(--gyg-navy, #1a2b49);
          background: var(--gyg-surface-subtle, #f1f4f8);
        }

        .gyg-category-link.is-active {
          color: var(--gyg-navy, #1a2b49);
          background: #f1f4f8;
          border-color: var(--gyg-border, #e2e5eb);
          font-weight: 700;
        }

        .gyg-mobile-hamburger {
          display: none;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--gyg-border, #e2e5eb);
          border-radius: 8px;
          background: white;
          color: var(--gyg-navy, #1a2b49);
          font-size: 18px;
          cursor: pointer;
        }

        .gyg-mobile-search-strip {
          display: none;
          position: relative;
          padding: 8px 16px 10px;
          background: white;
          border-top: 1px solid var(--gyg-border-subtle, #edf0f5);
        }

        .gyg-mobile-search-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 13px;
          border: 1px solid #d5d9e2;
          border-radius: 9999px;
          background: #f8f9fb;
          text-align: left;
          cursor: pointer;
        }

        .gyg-mobile-search-input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: none;
          background: transparent;
          color: var(--gyg-navy, #1a2b49);
          font-size: 13px;
        }

        .gyg-mobile-search-strip .gyg-autocomplete-dropdown {
          position: absolute;
          top: calc(100% + 2px);
          left: 12px;
          right: 12px;
          width: auto;
          max-height: 55vh;
        }

        .gyg-mobile-drawer {
          display: none;
        }

        @media (min-width: 1024px) {
          .gyg-desktop-only {
            display: inline-flex !important;
          }
        }

        @media (min-width: 641px) and (max-width: 1023.98px) {
          .gyg-header-primary {
            gap: 10px;
          }

          .gyg-brand-title {
            font-size: 21px;
          }

          .gyg-brand-symbol {
            width: 35px;
            height: 35px;
          }

          .gyg-desktop-only {
            display: none !important;
          }

          .gyg-segmented-search {
            flex: 1 1 auto;
            max-width: none;
          }

          .gyg-search-segment-badge,
          .gyg-search-divider {
            display: none !important;
          }

          .gyg-mobile-hamburger {
            display: flex;
          }

          .gyg-utility-group {
            gap: 4px;
          }

          .gyg-utility-btn {
            padding: 8px 10px;
          }

          .gyg-category-ribbon {
            overflow: hidden;
          }

          .gyg-category-ribbon .gyg-scroll-pills {
            overflow-x: auto;
            flex-wrap: nowrap;
            scrollbar-width: none;
          }

          .gyg-category-ribbon .gyg-scroll-pills::-webkit-scrollbar {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .gyg-header-primary {
            min-height: 62px;
            gap: 8px;
          }

          .gyg-brand-link {
            gap: 7px;
          }

          .gyg-brand-title {
            font-size: 21px;
          }

          .gyg-brand-symbol {
            width: 34px;
            height: 34px;
            border-radius: 9px;
            font-size: 17px;
          }

          .gyg-segmented-search {
            display: none !important;
          }

          .gyg-mobile-search-strip {
            display: block;
          }

          .gyg-mobile-hamburger {
            display: flex;
            width: 36px;
            height: 36px;
          }

          .gyg-utility-group {
            gap: 5px;
          }

          .gyg-utility-btn {
            padding: 7px;
            font-size: 14px;
          }

          .gyg-utility-group > a.gyg-btn-dark {
            padding: 8px 10px !important;
            font-size: 12px !important;
          }

          .gyg-category-ribbon {
            display: none;
          }

          .gyg-mobile-drawer {
            display: block;
            max-height: 65vh;
            overflow-y: auto;
            padding: 12px;
            background: white;
            border-top: 1px solid var(--gyg-border, #e2e5eb);
            box-shadow: 0 12px 20px rgba(26, 43, 73, .08);
          }

          .gyg-autocomplete-item {
            gap: 9px;
            padding: 10px 8px;
          }

          .gyg-autocomplete-icon {
            width: 33px;
            height: 33px;
          }

          .gyg-result-title {
            font-size: 12.5px;
          }

          .gyg-result-description {
            font-size: 11px;
          }
        }

        @media (max-width: 360px) {
          .gyg-brand-title {
            font-size: 18px;
          }

          .gyg-brand-symbol {
            width: 31px;
            height: 31px;
          }

          .gyg-utility-group {
            gap: 2px;
          }

          .gyg-utility-group > a.gyg-btn-dark {
            padding: 7px 8px !important;
          }

          .gyg-mobile-hamburger {
            width: 33px;
            height: 33px;
          }
        }
      `}</style>

      <header className="gyg-header-root">
        <div className="app-container">
          <div className="gyg-header-primary">
            <Link
              className="gyg-brand-link"
              to="/"
              onClick={() => {
                setShowSearch(false);
                setShowProfile(false);
              }}
            >
              <div className="gyg-brand-symbol">
                <i className="fa-solid fa-compass"></i>
              </div>

              <span className="gyg-brand-title">
                Nexora<span>.</span>
              </span>
            </Link>

            <div className="gyg-segmented-search" ref={searchRef}>
              <div className="gyg-search-segment-input">
                <i
                  className="fa-solid fa-magnifying-glass"
                  style={{ color: "var(--gyg-coral)" }}
                ></i>

                <input
                  type="text"
                  placeholder="Where to? What do you want to explore?"
                  aria-label="Search Nexora catalog"
                  value={search}
                  onFocus={() => setShowSearch(true)}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowSearch(true);
                  }}
                  onKeyDown={(e) => {
                    if (
                      e.key === "Enter" &&
                      filteredItems.length > 0 &&
                      search.trim()
                    ) {
                      handleSearchSelect(filteredItems[0]);
                    }

                    if (e.key === "Escape") {
                      setShowSearch(false);
                    }
                  }}
                />

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    className="btn p-0 border-0 text-muted me-1"
                    onClick={() => {
                      setSearch("");
                      setShowSearch(true);
                    }}
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                )}
              </div>

              <div className="gyg-search-divider d-none d-md-block"></div>

              <div
                className="gyg-search-segment-badge d-none d-md-flex"
                onClick={() => setShowSearch(true)}
              >
                <i className="fa-regular fa-compass text-muted"></i>
                <span>Categories</span>
              </div>

              <button
                type="button"
                className="gyg-search-btn-circle"
                aria-label="Submit Search"
                onClick={() => {
                  if (filteredItems.length > 0 && search.trim()) {
                    handleSearchSelect(filteredItems[0]);
                  } else {
                    setShowSearch(!showSearch);
                  }
                }}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </button>

              {showSearch && renderSearchResults()}
            </div>

            <div className="gyg-utility-group">
              <Link
                to="/Food"
                className="gyg-utility-btn gyg-desktop-only position-relative"
                title="View Saved Favorites"
              >
                <i className="fa-regular fa-heart"></i>
                <span>Wishlist</span>

                {savedCount > 0 && (
                  <span className="gyg-badge-count">{savedCount}</span>
                )}
              </Link>

              

              {!user ? (
                <Link
                  to="/Signup"
                  className="gyg-btn-dark py-2 px-3 text-nowrap"
                  style={{ fontSize: "13.5px" }}
                >
                  <i className="fa-regular fa-user"></i>
                  <span> Sign up</span>
                </Link>
              ) : (
                <div className="gyg-profile-wrapper" ref={profileRef}>
                  <button
                    type="button"
                    className="gyg-user-pill"
                    onClick={() => setShowProfile(!showProfile)}
                    aria-expanded={showProfile}
                    aria-label="User Account Menu"
                  >
                    <span className="gyg-user-avatar">{firstInitial}</span>

                    <span className="gyg-desktop-only">
                      {userData?.firstName || "Account"}
                    </span>

                    <i
                      className="fa-solid fa-chevron-down"
                      style={{
                        fontSize: "10px",
                        color: "var(--gyg-text-muted)",
                      }}
                    ></i>
                  </button>

                  {showProfile && (
                    <div className="gyg-profile-dropdown">
                      <div className="d-flex align-items-center gap-3 pb-3 mb-2 border-bottom">
                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold fs-5 flex-shrink-0"
                          style={{
                            width: "42px",
                            height: "42px",
                            background: "var(--gyg-coral)",
                          }}
                        >
                          {firstInitial}
                        </div>

                        <div className="flex-grow-1" style={{ minWidth: 0 }}>
                          <h6
                            className="fw-bold mb-0 text-truncate"
                            style={{ color: "var(--gyg-navy)" }}
                          >
                            {fullName || "Nexora Explorer"}
                          </h6>

                          <small className="text-muted d-block text-truncate">
                            Member Account
                          </small>
                        </div>
                      </div>

                      <div className="d-flex flex-column gap-1 mb-2">
                        <Link
                          to="/Admin"
                          className="gyg-utility-btn w-100 justify-content-start"
                          onClick={() => setShowProfile(false)}
                        >
                          <i className="fa-solid fa-chart-pie me-2 text-primary"></i>
                          Admin Dashboard
                        </Link>

                        <Link
                          to="/Products"
                          className="gyg-utility-btn w-100 justify-content-start"
                          onClick={() => setShowProfile(false)}
                        >
                          <i className="fa-solid fa-bag-shopping me-2 text-warning"></i>
                          Products &amp; Cart
                        </Link>

                        <Link
                          to="/Crud"
                          className="gyg-utility-btn w-100 justify-content-start"
                          onClick={() => setShowProfile(false)}
                        >
                          <i className="fa-solid fa-user-graduate me-2 text-success"></i>
                          Student Management
                        </Link>
                      </div>

                      <div className="pt-2 border-top">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger w-100 rounded-pill fw-bold"
                          onClick={handleLogout}
                        >
                          <i className="fa-solid fa-arrow-right-from-bracket me-1"></i>
                          Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                className="gyg-mobile-hamburger"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                <i
                  className={`fa-solid ${
                    mobileMenuOpen ? "fa-xmark" : "fa-bars"
                  }`}
                ></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="gyg-mobile-search-strip" ref={mobileSearchRef}>
          <div className="gyg-mobile-search-trigger">
            <i className="fa-solid fa-magnifying-glass text-muted"></i>

            <input
              type="text"
              className="gyg-mobile-search-input"
              placeholder="Where to? Search Nexora..."
              aria-label="Search Nexora on mobile"
              value={search}
              onFocus={() => setShowSearch(true)}
              onChange={(e) => {
                setSearch(e.target.value);
                setShowSearch(true);
              }}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  filteredItems.length > 0 &&
                  search.trim()
                ) {
                  handleSearchSelect(filteredItems[0]);
                }

                if (e.key === "Escape") {
                  setShowSearch(false);
                }
              }}
            />

            {search && (
              <button
                type="button"
                className="btn p-0 border-0 text-muted"
                aria-label="Clear mobile search"
                onClick={() => {
                  setSearch("");
                  setShowSearch(true);
                }}
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            )}
          </div>

          {showSearch && renderSearchResults()}
        </div>

        {/* Desktop and Tablet Category Ribbon */}
        <div className="gyg-category-ribbon">
          <div className="app-container">
            <div className="gyg-scroll-pills">
              <Link
                to="/"
                className={`gyg-category-link ${
                  isActive("/") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-compass text-danger"></i>
                Discover
              </Link>

              <Link
                to="/Products"
                className={`gyg-category-link ${
                  isActive("/Products") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-bag-shopping text-warning"></i>
                Products &amp; Shop
              </Link>

              <Link
                to="/Electronics"
                className={`gyg-category-link ${
                  isActive("/Electronics") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-laptop text-primary"></i>
                Electronics
              </Link>

              <Link
                to="/Food"
                className={`gyg-category-link ${
                  isActive("/Food") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-utensils text-danger"></i>
                Food &amp; Recipes
              </Link>

              <Link
                to="/Vehicle"
                className={`gyg-category-link ${
                  isActive("/Vehicle") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-car text-info"></i>
                Vehicle Fleet
              </Link>

              <Link
                to="/Crud"
                className={`gyg-category-link ${
                  isActive("/Crud") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-user-graduate text-success"></i>
                Students CRUD
              </Link>

              <Link
                to="/Community"
                className={`gyg-category-link ${
                  isActive("/Community") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-users text-secondary"></i>
                Community
              </Link>

              <Link
                to="/Admin"
                className={`gyg-category-link ${
                  isActive("/Admin") ? "is-active" : ""
                }`}
              >
                <i className="fa-solid fa-chart-pie text-dark"></i>
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="gyg-mobile-drawer">
            <div className="d-flex flex-column gap-1">
              {[
                { name: "Discover", path: "/", icon: "fa-compass" },
                {
                  name: "Products & Shop",
                  path: "/Products",
                  icon: "fa-bag-shopping",
                },
                {
                  name: "Electronics",
                  path: "/Electronics",
                  icon: "fa-laptop",
                },
                {
                  name: "Food & Recipes",
                  path: "/Food",
                  icon: "fa-utensils",
                },
                {
                  name: "Vehicle Fleet",
                  path: "/Vehicle",
                  icon: "fa-car",
                },
                {
                  name: "Students CRUD",
                  path: "/Crud",
                  icon: "fa-user-graduate",
                },
                {
                  name: "Community",
                  path: "/Community",
                  icon: "fa-users",
                },
                {
                  name: "Admin Dashboard",
                  path: "/Admin",
                  icon: "fa-chart-pie",
                },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`d-flex align-items-center gap-3 p-2 px-3 rounded-3 text-decoration-none fw-semibold ${
                    isActive(link.path)
                      ? "bg-light text-danger fw-bold"
                      : "text-dark"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <i className={`fa-solid ${link.icon} text-muted`}></i>
                  <span>{link.name}</span>
                </Link>
              ))}

            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default Header;
