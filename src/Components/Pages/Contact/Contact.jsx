import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Contact.css";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [captchaLoading, setCaptchaLoading] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required.";
        else if (!/^[A-Za-z\s]+$/.test(value))
          error = "Name can only contain letters.";
        break;
      case "email":
        if (!value.trim()) error = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Invalid email format.";
        break;
      case "subject":
        if (!value.trim()) error = "Subject is required.";
        break;
      case "message":
        if (!value.trim()) error = "Message is required.";
        break;
      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setFormErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
    setSuccess("");
  };

  const handleCaptchaClick = (e) => {
    e.preventDefault();
    if (captchaChecked || captchaLoading) return;

    setCaptchaLoading(true);
    setTimeout(() => {
      setCaptchaChecked(true);
      setCaptchaLoading(false);
    }, 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let errors = {};
    let isValid = true;

    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) {
        errors[key] = error;
        isValid = false;
      }
    });

    if (!captchaChecked) {
      errors.captcha = "Please verify you are not a robot.";
      isValid = false;
    }

    setFormErrors(errors);

    if (!isValid) return;

    setSuccess("Your message has been sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setFormErrors({});
    setCaptchaChecked(false);
  };

  // Prevent non-alphabetical characters in name
  const handleNameKeyDown = (e) => {
    const allowedKeys = [
      "Backspace",
      "Tab",
      "ArrowLeft",
      "ArrowRight",
      "Delete",
      " ", // allowed control keys
    ];
    if (!/^[a-zA-Z]$/.test(e.key) && !allowedKeys.includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className="contact">
      <div className="about_sec">
        <Navbar color="black" />
        <Icons />
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="back_img_container"
        >
          <div className="back_img">
            <div className="hover_text">
              Contact Us
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Contact Us
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="form-wrapper d-flex justify-content-center align-items-center pt-5">
          <main className="contact-box rounded-4 shadow-lg p-5">
            <h2 className="fw-bold text-white mb-3 text-center">
              Let's Get In Touch
            </h2>
            <p className="mb-4 text-light text-center">
              We’d love to hear from you. Fill out the form below to get
              started.
            </p>

            <form onSubmit={handleSubmit} className="form-grid">
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className={`form-control ${
                      formErrors.name ? "is-invalid" : ""
                    }`}
                    value={formData.name}
                    onChange={handleChange}
                    onKeyDown={handleNameKeyDown}
                  />
                  {formErrors.name && (
                    <div className="text-danger mt-1">{formErrors.name}</div>
                  )}
                </div>
                <div className="col-md-6">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className={`form-control ${
                      formErrors.email ? "is-invalid" : ""
                    }`}
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {formErrors.email && (
                    <div className="text-danger mt-1">{formErrors.email}</div>
                  )}
                </div>
              </div>

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className={`form-control mt-3 ${
                  formErrors.subject ? "is-invalid" : ""
                }`}
                value={formData.subject}
                onChange={handleChange}
              />
              {formErrors.subject && (
                <div className="text-danger mt-1">{formErrors.subject}</div>
              )}

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                className={`form-control mt-3 ${
                  formErrors.message ? "is-invalid" : ""
                }`}
                value={formData.message}
                onChange={handleChange}
              ></textarea>
              {formErrors.message && (
                <div className="text-danger mt-1">{formErrors.message}</div>
              )}

              {/* CAPTCHA Simulation */}
              <div className="recaptcha-box mt-3">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    className="recaptcha-checkbox"
                    checked={captchaChecked}
                    disabled={captchaChecked}
                    onClick={handleCaptchaClick}
                  />
                  <span className="custom-checkbox">
                    {captchaLoading ? (
                      <span className="spinner" />
                    ) : (
                      captchaChecked && <span className="checkmark">✔</span>
                    )}
                  </span>
                  <span className="recaptcha-text">I'm not a robot</span>
                </label>
                <div className="recaptcha-logo">
                  <img
                    src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                    alt="reCAPTCHA logo"
                  />
                  <div className="recaptcha-links">
                    <Link to="/Privacy">Privacy</Link> · <Link to="/Terms_Con">Terms</Link>
                  </div>
                </div>
              </div>
              {formErrors.captcha && (
                <div className="text-danger mt-1">{formErrors.captcha}</div>
              )}

              {success && (
                <p className="text-success text-center fw-medium d-block mb-2">
                  {success}
                </p>
              )}

              <button type="submit" className="btn-submit">
                Send A Message
              </button>
            </form>
          </main>
        </div>

        {/* Contact Info Section */}
        <div className="row contact-info-section text-white text-center py-5">
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="info-box p-4 rounded-3 h-100 shadow">
              <h3 className="mb-3">📍 Address</h3>
              <hr className="divider" />
              <p>
                411-412, Rajhans Platinum Plaza,
                <br />
                Canal Road, Adajan
                <br />
                Surat - 395009
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="info-box p-4 rounded-3 h-100 shadow">
              <h3 className="mb-3">📞 Phone</h3>
              <hr className="divider" />
              <a href="tel:+919913723476"><p>+91 9913723476</p></a>
            </div>
          </div>
          <div className="col-lg-4 col-md-6 mb-4">
            <div className="info-box p-4 rounded-3 h-100 shadow">
              <h3 className="mb-3">📧 Email</h3>
              <hr className="divider" />
              <p>
                <a
                  href="mailto:hello@uturnmedia.in"
                  className="text-decoration-none text-white"
                >
                  hello@uturnmedia.in
                </a>
              </p>
            </div>
          </div>
        </div>

        <ScrollToTop />
        <Footer />
      </div>
    </div>
  );
};

export default Contact;
