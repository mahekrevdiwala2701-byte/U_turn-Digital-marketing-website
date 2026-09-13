import React, { useState } from "react";
import "./FB.css";
import Navbar from "../../Navbar/Navbar";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Footer from "../../Footer/Footer";
import brand1 from "../../../assets/brand_1.png";
import idea from "../../../assets/ideas.png";
import faq from "../../../assets/faq.jpg";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const Brand = () => {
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
    <div className="FB_section">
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
              Facebook and Instagram Service
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Facebook and Instagram
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="Requirement1 row">
          <div className="col-lg-6 col-md-6 col-sm-12 img_section">
            <img src={brand1} alt="" className="ex1" />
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
                  Use The Power Of Facebook and Instagram Marketing Services In
                  India to Grow Your Business
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                According to the global estimation, around 18.4% of people are
                spending on Facebook ads. There are various opportunities
                available to generate ads on social media like YouTube,
                LinkedIn, and Twitter through which you can reach out to your
                potential customer out there.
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
                <motion.h1 {...fadeInUp}>What We Do</motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                Our expert team manages Facebook and Instagram marketing
                campaigns in India to optimize your budget and boost profits. We
                plan promotions, set up campaigns, analyze data regularly, and
                improve performance to increase leads and revenue. Since many
                businesses invest heavily in these platforms, and most consumers
                make purchase decisions based on Facebook and Instagram ads, we
                focus on maximizing your reach and impact.
              </motion.p>
              
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 img_section order-1 order-lg-2">
            <img src={idea} alt="Vision" className="PPC" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="faq_section text-center"
        >
          <h1>FAQs About Facebook and Instagram Marketing Services In India</h1>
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
                    WHAT ARE FACEBOOK AND INSTAGRAM MARKETING?
                    <span className="faq-icon">
                      {activeIndex === 0 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 0 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      These are some of the most reliable options for social
                      media marketing. It’s a platform that allows you to expand
                      your business and advertise by knowing the crowd about
                      your brand with High ROI, traffic, and conversion rates.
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
                    HOW MANY LEADS CAN WE GENERATE FROM FACEBOOK ADVERTISING?
                    <span className="faq-icon">
                      {activeIndex === 1 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 1 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Facebook is considered one of the most efficient social
                      media platforms to generate leads. There is no specific
                      number of how many leads you will generate, but it allows
                      you to connect with more customers than any other
                      platform.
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
                    HOW MUCH WILL I BE CHARGED FOR FACEBOOK AND INSTAGRAM
                    ADVERTISING?
                    <span className="faq-icon">
                      {activeIndex === 2 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 2 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Your charge for both social media depends on the clicks
                      that are done on your ad. But if we look at the
                      comparison, then Instagram is quite expensive compared to
                      Facebook ads.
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
                    CAN I RUN FACEBOOK AND INSTAGRAM ADS ON MY OWN?
                    <span className="faq-icon">
                      {activeIndex === 3 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 3 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      Yes, it’s possible to run ads on both the social media for
                      which you need to convert Instagram profile into a
                      professional account and for Facebook, it’s the Facebook
                      business page by which you can head straight to the
                      Facebook Ads Manager or Business Manager to create your
                      Facebook ad campaign.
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

export default Brand;
