import React, { useState } from "react";
import "./SEO.css";
import Navbar from "../../Navbar/Navbar";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Footer from "../../Footer/Footer";
import ex from "../../../assets/expertise.png";
import SEO from "../../../assets/SEO_1.png";
import vission from "../../../assets/social_media1.avif";
import faq from "../../../assets/faq.jpg";
import Faq from "../../Faq/Faq";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { motion } from "framer-motion";
import Icons from "../../icons/icons";

const SEO_section = () => {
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
    <div>
      <div className="SEO_Section">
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
              Seo-Services
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb">
                  <li class="breadcrumb-item">
                    <a href="/">Home</a>
                  </li>
                  <li class="breadcrumb-item active" aria-current="page">
                    SEO Service
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </motion.div>

        <div className="Requirement1 row">
          <div className="col-lg-6 col-md-6 col-sm-12 img_section">
            <img src={SEO} alt="" className="SEO" />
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
                  Best SEO Services In India That Increase Leads & Online Sales
                </motion.h1>
              </div>
              <hr />
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                What most matters to the business is the organic traffic that
                ranks your website. Every variable is analysed that affects
                SERPs which is the domain authority to site speed.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.9 }}
              >
                200% Most of our SEO campaigns double their traffic within 6
                months.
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
                  Improve your ROI and Drive More Traffic to your Website.
                </motion.h1>
              </div>
              <hr />
              <motion.ul
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", delay: 0.7 }}
              >
                <li>Finding new and significant business limits</li>
                <li>
                  It increases the performance and efficiency at a company level
                </li>
                <li>
                  Allow you to find out the new products/services and the
                  process of promoting it
                </li>
                <li>Improvisation in making a business decision</li>
                <li>
                  Better understanding the needs and requirements of the
                  customer
                </li>
              </motion.ul>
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
          <div className="col-lg-6 col-md-6 col-sm-12 img_section order-1 order-lg-2">
            <img src={vission} alt="Vision" className="req2" />
          </div>
        </div>

        <div className="slider text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="mb-5"
          >
            Custom Professional SEO Services In India
          </motion.h1>
          <div className="row">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.3 }}
              className="col-lg-6 col-md-12 col-sm- 12"
            >
              <div className="container">
                <div className="wrapper w2">
                  <div className="data d1">
                    <h1>
                      Audit & Competitive Analysis
                      <p>
                        We begin our SEO strategy by setting clear goals and identifying key challenges. Through in-depth website analysis and competitor research, we uncover issues and growth opportunities. Our team stays in touch with regular updates, insights, and performance reports.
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
                <div className="wrapper w2">
                  <div className="data d2">
                    <h1>
                      Website Architecture Optimization
                      <p>
                        Broken links, slow loading, or coding issues can harm your rankings. Our SEO team runs a thorough technical audit to fix index bloat, canonical errors, sitemap issues, and toxic links. We also improve internal linking, URLs, and guide content curation to boost on-site SEO.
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
                <div className="wrapper w2">
                  <div className="data d1">
                    <h1>
                      On-Page SEO Services
                      <p>
                        We conduct advanced website analysis with detailed
                        keyword and optimization reports, offering actionable
                        content and marketing suggestions to improve search
                        engine performance. On-page SEO is a critical part of
                        our services in India, covering key elements like meta
                        tags, internal and outbound linking, structured
                        snippets, mobile-friendliness, and site speed. Our
                        experts ensure your website is fully optimized to go
                        from good to great.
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
                <div className="wrapper w2">
                  <div className="data d1">
                    <h1>
                      Off-Page SEO Services
                      <p>
                        We perform website analysis with keyword reports, offering actionable SEO suggestions. Our on-page SEO covers meta tags, links, snippets, mobile-friendliness, and speed — ensuring your site is optimized for better rankings.                      </p>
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
                <div className="wrapper w2">
                  <div className="data d1">
                    <h1>
                      Technical Page SEO
                      <p>
                        We ensure your website is free of technical issues that
                        could harm your rankings. With proper technical
                        optimization, we make it easier for search engines to
                        crawl and rank your site effectively.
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
          <h1>Search Engine Optimization FAQ</h1>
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
                    HOW MUCH TIME DOES IT REQUIRE GETTING RESULTS FROM YOUR SEO
                    SERVICES?
                    <span className="faq-icon">
                      {activeIndex === 0 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 0 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      According to industry norms, it requires around 6 to 12
                      months to get the right outcomes when you choose our SEO
                      services. The justification depends on the white-hat SEO
                      services. Currently, a portion of our customers has
                      acquired outcomes in under 90 days with our neighborhood
                      showcasing.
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
                    WHICH SEO TOOLS ARE USED IN SEO SERVICE?
                    <span className="faq-icon">
                      {activeIndex === 1 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 1 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      As there are many SEO tools available out there for every
                      SEO service, but there isn’t any single tool mentioned
                      that can be said as the best one. As every tool perform
                      different task like.
                      <p>Ahrefs-Competitor content and backlink research.</p>
                      <p>
                        MOZ Pro’s-Mentions your brand on the published website.
                      </p>
                      <p>SEMrush-Rank and visibility tracking</p>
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
                    WHERE DO I PUT MY SEO KEYWORDS?
                    <span className="faq-icon">
                      {activeIndex === 2 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 2 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      That’s true, there are paragraphs where you need to add
                      your keywords. So, to optimize your page, keywords need to
                      add in the H1 title, intro paragraph, and H2 title.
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
                    WHAT IS SEO META TAGS AND META TITLES?
                    <span className="faq-icon">
                      {activeIndex === 3 ? "-" : "+"}
                    </span>
                  </div>
                  <div
                    className="faq-answer-container"
                    style={{ maxHeight: activeIndex === 3 ? "500px" : "0px" }}
                  >
                    <div className="faq-answer">
                      It can be explained as an HTML code in the header of the
                      web page that allows the search engines to understand the
                      title and the content of the page.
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

export default SEO_section;
