import React from "react";
import "./Digital_marketing.css";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import req1 from "../../../assets/req1.png";
import vission from "../../../assets/req2.webp";
import Faq from "../../Faq/Faq";
import Slider from "../../Slider/Slider";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const Digital_marketing = () => {
  return (
    <div className="digi_section">
      <div className="about_sec">
        <Navbar color="black" />
        <Icons />
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="back_img_container"
        >
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.5" }}
            className="back_img"
          >
            <div className="hover_text">
              Digital Marketing Services
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Digital Marketing
                  </li>
                </ol>
              </nav>
            </div>
          </motion.div>
        </motion.div>

        <div className="Requirement1 row">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.6" }}
            className="col-lg-6 col-md-6 col-sm-12 img_section"
          >
            <img src={req1} alt="" className="req1" />
          </motion.div>
          <div className="col-lg-6 col-md-6 col-sm-12">
            <div className="heading">
              <div className="heading-wrapper">
                <motion.div
                  className="accent-icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  ✨
                </motion.div>
                <motion.h1 {...fadeInUp}>
                  The Requirement of Digital Marketing Services
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: "0.7" }}
              >
                Digital marketing services In India is now a basic necessity for
                every business. As digital marketing services in India allow the
                organization to connect with potential clients in a more
                beneficial way which creates a strong relationship with
                customers, therefore we create strategies that ensure to receive
                a positive impact and view an up growth in success through
                digital marketing services.
              </motion.p>
              <a href="/Free_Con">
                <motion.button
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: "1" }}
                >
                  Free Consultation
                </motion.button>
              </a>
            </div>
          </div>
        </div>

        <div className="Requirement2 row">
          <div className="col-lg-6 col-md-6 col-sm-12 text_section order-2 order-lg-1">
            <div className="heading2">
              <div className="heading-wrapper">
                <motion.div
                  className="accent-icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  ✨
                </motion.div>
                <motion.h1 {...fadeInUp}>
                  Why Are Digital Marketing Services Is Used?
                </motion.h1>
              </div>
              <hr />
              <ul>
                <motion.li
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: "0.3" }}
                >
                  Finding new and significant business limits
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: "0.4" }}
                >
                  It increases the performance and efficiency at a company level
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: "0.5" }}
                >
                  Allow you to find out the new products/services and the
                  process of promoting it
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: "0.6" }}
                >
                  Improvisation in making a business decision
                </motion.li>
                <motion.li
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: "0.7" }}
                >
                  Better understanding the needs and requirements of the
                  customer
                </motion.li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 img_section order-1 order-lg-2">
            <img src={vission} alt="Vision" className="req2" />
          </div>
        </div>

        <Slider />

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="faq_section text-center"
        >
          <h1>Frequently Asked Questions</h1>
          <Faq />
        </motion.div>
        <ScrollToTop />
        <div className="footer">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Digital_marketing;
