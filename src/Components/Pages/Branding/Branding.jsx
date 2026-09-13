import React, { useState } from "react";
import "./Branding.css";
import Navbar from "../../Navbar/Navbar";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Footer from "../../Footer/Footer";
import organization from "../../../assets/Organization.png";
import faq from "../../../assets/faq.jpg";
import exp2 from "../../../assets/expertise2.jpg";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const Branding = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="branding_section">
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
              Branding-Services
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    Branding
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="Requirement1 row">
          <div className="col-lg-6 col-md-6 col-sm-12 img_section">
            <img src={organization} alt="organization" className="ex1" />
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
                  Make Your Organization Into A Global Brand With Our Branding
                  Strategies
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                U-Turn Digital Media LLP. is a branding agency that makes your
                organizations and offerings into a well-known global brand with
                help of its techniques and branding strategy. U-Turn Digital
                Media LLP. understands your organization and offerings and
                guides you through the marketing fields to win the hearts and
                minds of potential clients.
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
                  We Assist You With Outstanding Ideas That Keep Your
                  Possibilities Alive.
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.5 }}
              >
                As a branding services agency, we know branding is crucial for
                building your business reputation and attracting new prospects.
                Nearly every business focuses on branding to grow and retain
                customers.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
                className="mt-0 pt-0"
              >
                At U-Turn Digital Media LLP, we offer a range of branding
                services to elevate your designs and marketing efforts. Whether
                you have a website or ad campaigns, our expertise enhances image
                sliders, banners, graphics, and more.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.9 }}
                className="mt-0 pt-0"
              >
                If you have branding ideas, share them with us — our team will
                deliver tailored designs to fit your needs. We also offer
                flexible monthly and hourly packages.
              </motion.p>
              
            </div>
          </div>
          <div className="col-lg-6 col-md-6 col-sm-12 img_section order-1 order-lg-2">
            <img src={exp2} alt="Vision" className="PPC" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.5 }}
          className="faq_section text-center"
        >
          <h1>Frequently Asked Questions</h1>
          <div className="faq-main-container">
            <div className="faq-image-section">
              <img src={faq} alt="FAQ Visual" />
            </div>

            <div className="faq-page">
              <div className="faq-wrapper">
                {[...Array(5)].map((_, i) => {
                  const questions = [
                    "WHAT IS THE PURPOSE OF HAVING A BRAND?",
                    "DO I NEED A LOGO TO BUILD A BRAND?",
                    "HOW MUCH DOES IT COST TO BUILD A BRAND?",
                    "HOW TO EXPAND MY BRAND TOWARD POTENTIAL CLIENTS?",
                    "WHAT MAKES A BRAND SUCCESSFUL?",
                  ];

                  const answers = [
                    <>
                      Branding is more than simply a way to establish a
                      business; it’s also a way to attract new and potential
                      customers. A brand not only gives your customers a means
                      to remember you, but it also gives your company an
                      identity.
                    </>,
                    <>
                      Just a single logo can’t explain your brand whereas a name
                      represents your brand and company name. But if you go for
                      a logo design it’s symbol makes it unique and different
                      from other brands.
                    </>,
                    <>
                      The capital can’t be determined while building up a brand,
                      as it mostly depends on the industry you work in and the
                      time of your company establishment. Many new brands may
                      spend up to 50% to 80% on their gross marketing in order
                      to achieve brand awareness.
                    </>,
                    <>
                      Not only by keeping on constant update of your
                      organization, but, identify what the customers are looking
                      for in your company. If you fulfill their needs and
                      requirements, those customers will be converted into
                      potential clients and eventually your organization will be
                      known as a global brand.
                    </>,
                    <>
                      Have a unique personality that is suitable for your target
                      audience. Maintain communication and design accuracy
                      across all interactions, showcasing the position and
                      personality.
                    </>,
                  ];

                  return (
                    <div className="faq-container" key={i}>
                      <div
                        className={`faq-question ${
                          activeIndex === i ? "active" : ""
                        }`}
                        onClick={() => toggleAccordion(i)}
                      >
                        {questions[i]}
                        <span className="faq-icon">
                          {activeIndex === i ? "-" : "+"}
                        </span>
                      </div>
                      <div
                        className="faq-answer-container"
                        style={{
                          maxHeight: activeIndex === i ? "500px" : "0px",
                        }}
                      >
                        <div className="faq-answer">{answers[i]}</div>
                      </div>
                    </div>
                  );
                })}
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

export default Branding;
