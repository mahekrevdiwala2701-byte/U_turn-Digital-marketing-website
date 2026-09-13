import React, { useState } from "react";
import "./Management.css";
import Navbar from "../../Navbar/Navbar";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Footer from "../../Footer/Footer";
import social from "../../../assets/req1.png";
import platform from "../../../assets/expertise2.jpg";
import faq from "../../../assets/faq.jpg";
import Faq from "../../Faq/Faq";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const Management = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" },
  };

  return (
    <div className="manage_section">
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
              Social Media Service
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Social Media Service
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="Requirement1 row">
          <div className="col-lg-6 col-md-6 col-sm-12 img_section">
            <img src={social} alt="" className="ex1" />
          </div>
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
                  Social Media Management Services In India That Flourish Your
                  Business
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                If you’re having trouble in maintaining your brand’s channels on
                a constant and regular basis, the U-Turn Digital Media is a
                social media management company in India is just what you need.
                Your brand needs smart, focused social media content and
                promotion that keeps your social efforts uniform and powerful
                while also elevating your brand above the competition and all
                this can be done by using Social Media Management Services and
                Social Media Advertising.
              </motion.p>
              <a href="/Free_Con">
                <motion.button
                  initial={{ opacity: 0, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", delay: 1 }}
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
                  Is Being Active On Social Media Platforms Important To Your
                  Business?
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                Social Media Management services is a never ending trend where
                the people are connected to business pages, post and ad
                campaigns. Social Media Management services allows you to target
                your potential client which builds a trust between the business
                and clients
              </motion.p>
              
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 img_section order-1 order-lg-2">
            <img src={platform} alt="Vision" className="PPC" />
          </div>
        </div>

        <div className="slider text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="mb-5"
          >
            Our Social Media Management Services
          </motion.h1>
          <div className="row">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="col-lg-6 col-md-12 col-sm- 12"
            >
              <div className="container">
                <div className="wrapper w3">
                  <div className="data d1">
                    <h1>
                      Instagram and Facebook
                      <p>
                        Get live on the greatest social network that advertise
                        and boost up your brand. Through a storyline or visual
                        based. The following activities performed are:
                        <ul className="mt-3">
                          <li>Posting Daily Content</li>
                          <li>High Targeted Ads</li>
                          <li>Interacting with followers</li>
                        </ul>
                      </p>
                      <a href="/Free_Con">
                        <button className="mb-5">Free Consultation</button>
                      </a>
                    </h1>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="col-lg-6 col-md-12 col-sm-12 target"
            >
              <div className="container">
                <div className="wrapper w3">
                  <div className="data d2">
                    <h1>
                      LinkedIn
                      <p>
                        Get Connected with the market on the largest
                        professional network on the web. By performing the
                        following activities:
                        <ul className="mt-3">
                          <li>Posting to Business Page</li>
                          <li>Interacting with followers</li>
                          <li>High Targeted Advertising</li>
                        </ul>
                      </p>
                      <a href="/Free_Con">
                        <button className="mb-5">Free Consultation</button>
                      </a>
                    </h1>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="col-lg-6 col-md-12 col-sm-12 mt-5"
            >
              <div className="container">
                <div className="wrapper w3">
                  <div className="data d1">
                    <h1>
                      YouTube
                      <p>
                        Connect large number of audience regularly to increase
                        your leads with the following activities we perform such
                        as:
                        <ul className="mt-3">
                          <li>Daily Posting</li>
                          <li>Talking with Fans</li>
                          <li>High Targeted Ads</li>
                        </ul>
                      </p>
                      <a href="/Free_Con">
                        <button className="mb-5">Free Consultation</button>
                      </a>
                    </h1>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="col-lg-6 col-md-12 col-sm-12 mt-5"
            >
              <div className="container">
                <div className="wrapper w3">
                  <div className="data d1">
                    <h1>
                      Pinterest
                      <p>
                        Pin up your information to increase your audience with
                        huge followers where we perform the following
                        activities:
                        <ul className="mt-3">
                          <li>Posting to Business Page</li>
                          <li>Interacting with followers</li>
                          <li>High Targeted Advertising</li>
                        </ul>
                      </p>
                      <a href="/Free_Con">
                        <button className="mb-5">Free Consultation</button>
                      </a>
                    </h1>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="col-lg-6 col-md-12 col-sm-12 mt-5"
            >
              <div className="container">
                <div className="wrapper w3">
                  <div className="data d1">
                    <h1>
                      Twitter
                      <p>
                        Get posted on of the micro blogging social media
                        platform that boost ups your sales with a fast paced
                        communication as we perform the following activities
                        like:
                        <ul className="mt-3">
                          <li>Daily Tweeting</li>
                          <li>Responding to Mentions</li>
                          <li>Community by Others</li>
                        </ul>
                      </p>
                      <a href="/Free_Con">
                        <button className="mb-5">Free Consultation</button>
                      </a>
                    </h1>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="faq_section text-center"
        >
          <h1>FAQs About Social Media Management Services</h1>
          <div className="faq-main-container">
            <div className="faq-image-section">
              <img src={faq} alt="FAQ Visual" />
            </div>

            <div className="faq-page">
              <div className="faq-wrapper">
                {/* Question 1 */}
                <div className="faq-container">
                  <div
                    className={`faq-question ${
                      activeIndex === 0 ? "active" : ""
                    }`}
                    onClick={() => toggleAccordion(0)}
                  >
                    ON WHICH SOCIAL MEDIA PLATFORM SHOULD MY BRAND BE PRESENTED?
                    <span className="faq-icon">
                      {activeIndex === 0 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 0 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      There is no doubt social media is considered the best
                      platform to present your brand, but the key point is that
                      you should post your brand only on those platforms where
                      you can receive a maximum number of audiences or potential
                      clients.
                    </div>
                  </div>
                </div>

                {/* Question 2 */}
                <div className="faq-container">
                  <div
                    className={`faq-question ${
                      activeIndex === 1 ? "active" : ""
                    }`}
                    onClick={() => toggleAccordion(1)}
                  >
                    HOW CAN I GET MORE FOLLOWERS?
                    <span className="faq-icon">
                      {activeIndex === 1 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 1 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Followers on social media platforms play a vital role in
                      your organization’s up growth. To increase your followers,
                      you require creating high-quality content for the right
                      people at the right time. Creative and unique content
                      generates professional trust with your client.
                    </div>
                  </div>
                </div>

                {/* Question 3 */}
                <div className="faq-container">
                  <div
                    className={`faq-question ${
                      activeIndex === 2 ? "active" : ""
                    }`}
                    onClick={() => toggleAccordion(2)}
                  >
                    WHAT IS THE RIGHT FREQUENCY TO POST?
                    <span className="faq-icon">
                      {activeIndex === 2 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 2 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Posting on social media is neutral. Posting too less may
                      lose interest and flooding social posts may be annoying.
                      You just need to take into account how active is your
                      audience on your social media post.
                    </div>
                  </div>
                </div>

                {/* Question 4 */}
                <div className="faq-container">
                  <div
                    className={`faq-question ${
                      activeIndex === 3 ? "active" : ""
                    }`}
                    onClick={() => toggleAccordion(3)}
                  >
                    IS PAID SOCIAL MEDIA ADVERTISING A GOOD IDEA?
                    <span className="faq-icon">
                      {activeIndex === 3 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 3 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Adding some amount of investment or capital to social
                      media can be effective for your brand awareness. But do
                      keep in mind to invest in those social media platforms
                      where your ideal audience spends the most time.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <ScrollToTop />
        <Footer />
      </div>
    </div>
  );
};

export default Management;
