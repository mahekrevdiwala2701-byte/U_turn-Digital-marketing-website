import React, { useEffect, useState, useRef } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = (props) => {
  const [scrolled, setScrolled] = useState(false);
  const [offcanvasServicesOpen, setOffcanvasServicesOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1440);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    const handleResize = () => {
      const desktop = window.innerWidth >= 1440;
      setIsDesktop(desktop);
      if (desktop) {
        setOffcanvasServicesOpen(false); // close mobile dropdown on desktop
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Close services dropdown if clicked outside on mobile
  useEffect(() => {
    if (!isDesktop) {
      const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
          setOffcanvasServicesOpen(false);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [isDesktop]);

  const toggleOffcanvasServices = (e) => {
    if (isDesktop) {
      e.preventDefault();
      // no toggle on desktop; hover handles it
      return;
    }
    e.preventDefault();
    setOffcanvasServicesOpen((prev) => !prev);
  };

  const color = props.color;

  return (
    <section id="navbar">
      <nav
        className={`navbar navbar-expand-xl custom_navbar navbar_wrap ${
          scrolled ? "scroll_on" : ""
        } ${color}`}
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img src={logo} alt="logo" className="logo" />
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbar"
            aria-controls="offcanvasNavbar"
          >
            <i className="fas fa-bars"></i>
          </button>

          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
                <img src={logo} alt="logo" className="logo" />
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                <li className="nav-item">
                  <a className="nav-link active home_link" href="/">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/About_us">
                    About
                  </a>
                </li>

                {/* Services with toggle */}
                <li className="nav-item dropdown" ref={dropdownRef}>
                  <a
                    href="#services"
                    className="nav-link d-flex justify-content-between align-items-center"
                    onClick={toggleOffcanvasServices}
                    aria-expanded={offcanvasServicesOpen}
                    style={{ cursor: isDesktop ? "default" : "pointer" }}
                  >
                    <span>Services</span>
                    {!isDesktop && (
                      <span className="toggle-icon">
                        {offcanvasServicesOpen ? "−" : "+"}
                      </span>
                    )}
                  </a>

                  <ul
                    className={`dropdown-menu ${
                      offcanvasServicesOpen && !isDesktop ? "show" : ""
                    }`}
                    aria-labelledby="servicesDropdown"
                  >
                    <li>
                      <a className="dropdown-item" href="/Digital_marketing">
                        Digital Marketing
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="/Google_Ads">
                        Google Ads Services
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="/Branding">
                        Branding Service
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="/FB">
                        FB and Insta Ads
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="/SEO">
                        SEO Services
                      </a>
                    </li>
                    <li>
                      <a className="dropdown-item" href="/Management">
                        Social Media Management
                      </a>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <a className="nav-link" href="/Testimonials">
                    Testimonial
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/Contact">
                    Contact
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/Free_Con">
                    Free Consultation
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
