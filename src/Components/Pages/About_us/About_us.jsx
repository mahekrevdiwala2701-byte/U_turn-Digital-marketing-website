import React from "react";
import "./About_us.css";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import why_we1 from "../../../assets/why_we1.jpg";
import { motion } from "framer-motion";
import why_we2 from "../../../assets/ideas.png";
import { FaInstagram, FaYoutube, FaLinkedin, FaGoogle } from "react-icons/fa";
import { FaBullseye, FaRocket, FaHandsHelping } from "react-icons/fa";
import mission from "../../../assets/mission.png";
import vission from "../../../assets/vision.png";
import Icons from "../../icons/icons";
import { Link } from "react-router-dom";

const missionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.3, duration: 0.6, type: "spring" },
  }),
};

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const missionPoints = [
  {
    icon: <FaBullseye />,
    title: "Exceed Expectations",
    description:
      "Go beyond software to provide Web solutions that transform data into knowledge and help clients solve real problems.",
  },
  {
    icon: <FaRocket />,
    title: "Fuel Business Growth",
    description:
      "Enhance business growth with creative design and market-defining solutions that offer lasting competitive advantages.",
  },
  {
    icon: <FaHandsHelping />,
    title: "Empower Society",
    description:
      "Offer ideal platforms for corporations, networks, and agencies to create sustainable and impactful development.",
  },
];

const About_us = () => {
  return (
    <div className="about_sec">
      <Navbar />
      <Icons />
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: 0.5 }}
        className="back_img_container"
      >
        <div className="back_img">
          <div className="hover_text">
            How We Work
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  About Us
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </motion.div>

      <div className="digital_section">
        <div className="row">
          <div className="col-lg-6 col-md-12 col-12 digital_left">
            <div className="left_text">
              <div className="heading-wrapper">
                <motion.div
                  className="accent-icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ marginRight: "0.5rem" }}
                >
                  ✨
                </motion.div>
                <motion.h1
                  className="heading_2"
                  {...fadeInUp}
                  style={{ display: "inline-block" }}
                >
                  We are U-Turn Digital Media Solutions!
                </motion.h1>
              </div>
              <motion.hr
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              />
              <motion.p
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                A passionate team of Designers, Strategists In order to help our
                customers get just what they have ordered, we are motivated to
                achieve results. A simple mantra we have on our mind- if clients
                are happy, U-Turn Digital Media is super happy
              </motion.p>
            </div>
          </div>
          <div className="col-lg-6 col-md-12 col-12 digital_right">
            <motion.img
              src={why_we1}
              alt="AI Visual"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            />
          </div>
        </div>
      </div>
      <div className="digital_section">
        <div className="row">
          <div className="col-lg-6 col-md-12 col-12 digital_right">
            <motion.img
              src={why_we2}
              alt="AI Visual"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            />
          </div>
          <div className="col-lg-6 col-md-12 col-12 digital_left">
            <div className="left_text">
              <div className="heading-wrapper">
                <motion.div
                  className="accent-icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ marginRight: "0.5rem" }}
                >
                  ✨
                </motion.div>
                <motion.h1
                  className="heading_2"
                  {...fadeInUp}
                  style={{ display: "inline-block" }}
                >
                  Simple Solutions for Complex Connections
                </motion.h1>
              </div>
              <motion.hr
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              />
              <motion.p
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                IT solutions can be complicated and for that U-Turn Digital
                Media LLP. is the word that provides various digital marketing
                services such as google ads services, SEO services, Facebook and
                Instagram marketing, and Social Media Management.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      <div className="our_mission text-center">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "0.3" }}
          className="expertise-heading"
        >
          Our Mission
        </motion.h2>
        <hr className="mission_hr" />
        <div className="row mission_row align-items-center">
          <div className="col-md-6 text-start mission_text">
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: "0.45" }}
            >
              Exceed client's expectations by going beyond software to provide
              best Web solutions that transform data into knowledge, enabling
              them to solve their problems.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: "0.60" }}
            >
              Our mission is to enhance business growth of our customers with
              creative design, development and to deliver market defining high
              quality solutions that create value and reliable competitive
              advantage to customers around the globe.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: "0.8" }}
            >
              To help in providing ideal platform to the society
              /corporation/network association /agency through endurable
              development.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.7" }}
            className="col-md-6 text-center mission_img_wrap"
          >
            <img src={mission} alt="Mission Visual" className="mission_img" />
          </motion.div>
        </div>
      </div>

      <div className="our_vission">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "0.3" }}
          className="expertise-heading"
        >
          Our Vision
        </motion.h2>
        <hr className="mission_hr" />
        <div className="row mission_row align-items-center pb-5">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.5" }}
            className="col-md-6 text-center mission_img_wrap"
          >
            <img src={vission} alt="Mission Visual" className="mission_img" />
          </motion.div>
          <div className="col-md-6 text-start mission_text">
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: "0.9" }}
            >
              Leadership is the capacity to translate vision into reality To be
              the most pursued digital marketing agency by offering predominant
              digital solutions that are pricelessly significant.
            </motion.p>
          </div>
        </div>
      </div>

      <ScrollToTop />
      <div className="footer">
        <Footer />
      </div>
    </div>
  );
};

export default About_us;
