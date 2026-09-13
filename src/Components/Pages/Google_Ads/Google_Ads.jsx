import React, { useState } from "react";
import "./Google_Ads.css";
import Navbar from "../../Navbar/Navbar";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Footer from "../../Footer/Footer";
import ex from "../../../assets/expertise.png";
import PPC from "../../../assets/PPC.avif";
import faq from "../../../assets/faq.jpg";
import Faq from "../../Faq/Faq";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const Google_Ads = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="google_ads">
      <div className="about_sec">
        <Navbar color="black" />
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="back_img_container"
        >
          <div className="back_img">
            <div className="hover_text">
              Google Ads Services
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Google Ads
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="Requirement1 row">
          <div className="col-lg-6 col-md-6 col-sm-12 img_section">
            <img src={ex} alt="" className="ex1" />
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
                  Google Ads Services In India - Get Started The Right Way With
                  Google Ads
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: "0.7" }}
              >
                U-Turn Digital Media is the company that has developed a Google
                Ads services in India with help of our google ads specialist
                that allows you in generating more leads for your business in
                with PPC Bidding Strategies. Moreover, our Google Ads Agency
                experts have helped hundreds of companies and have received
                sustained profitability. Join us and get the best experience
                with U-Turn Digital Media Google Ads Agency.{" "}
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
                  We Serve All Types of Businesses to Generate Results they
                  never believed possible with the help og PPC Campaign
                  Management
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: "0.7" }}
              >
                From brick & mortar businesses to world-renowned Influencers,
                we’ve helped them target & convert their audience online.
              </motion.p>
              <motion.ul
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: "0.7" }}
              >
                <li>Local Businesses</li>
                <li>e-Commerce</li>
                <li>Info-Product Businesses</li>
                <li>Digital Agencies</li>
                <li>Plus Many More…</li>
              </motion.ul>
              
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 img_section order-1 order-lg-2">
            <img src={PPC} alt="Vision" className="PPC" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="faq_section text-center"
        >
          <h1>Why To Use Google Ads Services In India</h1>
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
                    WHAT IS GOOGLE ADS?
                    <span className="faq-icon">
                      {activeIndex === 0 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 0 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Google Ads can be mentioned as Online Advertising where
                      you can promote your products/ services on various web
                      pages and google search engine according to your budget
                      and targeting your potential customers.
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
                    HOW DOES GOOGLE ADS WORK?
                    <span className="faq-icon">
                      {activeIndex === 1 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 1 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Google Ads services in India works by displaying your
                      advertisement online by following this process.
                      <p>
                        Start by selecting your goal to reach out to your
                        potential clients.
                      </p>
                      <p>
                        Followed by selecting your geographic location where you
                        can receive maximum leads.
                      </p>
                      <p>
                        Finally, set up your monthly budget based on your
                        capital.
                      </p>
                      <p>
                        Once your ads get approved, you only need to pay when
                        your user gets engaged by clicking your ad on PPC
                        Advertising.
                      </p>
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
                    HOW MUCH DOES GOOGLE ADS COST?
                    <span className="faq-icon">
                      {activeIndex === 2 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 2 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      The cost of Google Ads services in India depends on the
                      budget that you set according to your convenience, as you
                      only need to pay when the user interacts with your ads.
                      There is no minimum budget set by google. You can stop
                      your advertisement anytime.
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
                    WHY DO I NEED AN AGENCY TO MANAGE GOOGLE ADS?
                    <span className="faq-icon">
                      {activeIndex === 3 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 3 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      <p>
                        If you work with an Agency regarding Google Ads, then
                        it’s surely going to be beneficial for your
                        organization. The Google Ads agency does not only
                        provide a guideline, but it is there to support you,
                        which fixes up the issue for successful approval from
                        Google Ads.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="faq-container">
                  <div
                    className={`faq-question ${
                      activeIndex === 4 ? "active" : ""
                    }`}
                    onClick={() => toggleAccordion(4)}
                  >
                    WHERE DO GOOGLE ADS DISPLAY?
                    <span className="faq-icon">
                      {activeIndex === 4 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 4 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      <p>
                        Google Ads are usually displayed above the Google search
                        result. Moreover, your ads are also displayed on the
                        website that is the part of Google partner network.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <Icons />
        <ScrollToTop />
        <Footer />
      </div>
    </div>
  );
};

export default Google_Ads;
