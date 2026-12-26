import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Free_Con.css";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const Free_Con = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [captchaVerified, setCaptchaVerified] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "name":
        if (!value.trim()) error = "Name is required.";
        else if (!/^[a-zA-Z\s]+$/.test(value))
          error = "Name must contain only letters.";
        break;
      case "phone":
        if (!value.trim()) error = "Phone is required.";
        else if (!/^\d{10}$/.test(value)) error = "Phone must be 10 digits.";
        break;
      case "email":
        if (!value.trim()) error = "Email is required.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Invalid email.";
        break;
      case "date":
        if (!value.trim()) error = "Date is required.";
        break;
      case "time":
        if (!value.trim()) error = "Time is required.";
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
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleKeyDown = (e, field) => {
    if (field === "name") {
      if (!/^[a-zA-Z\s]*$/.test(e.key)) {
        e.preventDefault();
      }
    } else if (field === "phone") {
      if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    let errors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) errors[key] = error;
    });

    if (!captchaVerified) {
      errors.captcha = "Please verify that you're not a robot.";
    }

    setFormErrors(errors);

    if (Object.keys(errors).length === 0) {
      setSuccess("Your appointment has been scheduled!");
      setFormData({
        name: "",
        phone: "",
        email: "",
        date: "",
        time: "",
      });
      setCaptchaVerified(false);
      document.getElementById("captcha-checkbox").checked = false;
    }
  };

  const handleCaptchaClick = (e) => {
    const box = e.target;
    if (box.classList.contains("loading") || box.checked) return;

    box.classList.add("loading");
    setTimeout(() => {
      box.classList.remove("loading");
      box.checked = true;
      box.classList.add("checked");
      setCaptchaVerified(true);
    }, 1500);

    e.preventDefault();
  };

  return (
    <div className="free_con_section">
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
              Free Consultation
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Free Consultation
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="free_heading">
          <h1>15 minutes free consultation</h1>
          <hr />
          <h2>
            Schedule your free consultation with our Marketing Expert now!
          </h2>
          <p>
            Schedule a free consultation with our Marketing Expert today! Our
            expert team has extensive experience in creating and managing
            successful Google Ads campaigns, and we’re dedicated to helping you
            achieve your business goals.
          </p>
        </div>

        <div className="form-wrapper d-flex justify-content-center align-items-center">
          <main className="contact-box rounded-4 shadow-lg p-5">
            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-row">
                <div className="form-group">
                  <label className="text-white">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "name")}
                  />
                  {formErrors.name && (
                    <small className="text-danger">{formErrors.name}</small>
                  )}
                </div>

                <div className="form-group">
                  <label className="text-white">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Enter Your Phone Number"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "phone")}
                  />
                  {formErrors.phone && (
                    <small className="text-danger">{formErrors.phone}</small>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="text-white">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {formErrors.email && (
                    <small className="text-danger">{formErrors.email}</small>
                  )}
                </div>

                <div className="form-group">
                  <label className="text-white">Select a Day</label>
                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={formData.date}
                    onChange={handleChange}
                  />
                  {formErrors.date && (
                    <small className="text-danger">{formErrors.date}</small>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="text-white">
                    Select a Time
                    <br />
                    <small>Duration: 15 min</small>
                  </label>
                  <input
                    type="time"
                    name="time"
                    className="form-control"
                    value={formData.time}
                    onChange={handleChange}
                  />
                  {formErrors.time && (
                    <small className="text-danger">{formErrors.time}</small>
                  )}
                </div>
              </div>

              {/* CAPTCHA */}
              <div className="recaptcha-box mt-3 mb-3">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    className="recaptcha-checkbox"
                    id="captcha-checkbox"
                    onClick={handleCaptchaClick}
                  />
                  <span className="custom-checkbox"></span>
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
                <small className="text-danger d-block">
                  {formErrors.captcha}
                </small>
              )}

              {success && (
                <p className="text-success text-center fw-medium d-block mb-2">
                  {success}
                </p>
              )}

              <button type="submit" className="btn-submit">
                Submit
              </button>
            </form>
          </main>
        </div>
        <ScrollToTop />
        <Footer />
      </div>
    </div>
  );
};

export default Free_Con;
