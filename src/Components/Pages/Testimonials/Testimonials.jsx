import React, { useState } from "react";
import "./Testimonials.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../Navbar/Navbar";
import Footer from "../../Footer/Footer";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Icons from "../../icons/icons";

const testimonials = [
  {
    name: "Raj Modi",
    role: "Managing Director, Horizon Motors",
    review:
      "U-Turn Digital Media has been with us since 2019, and they've transformed how we generate leads. Most of our business comes from their digital marketing strategies. Their support has been consistent, impactful, and appreciated.",
  },
  {
    name: "Kamlesh Singh",
    role: "CEO, AZA Diagnostic Centre",
    review:
      "U-Turn Digital Media handles our digital marketing campaigns with precision. Their focus on actual business generation through creative posts and customer interaction has set them apart from the crowd.",
  },
  {
    name: "Zaeem",
    role: "Managing Director, Horizon Motors",
    review:
      "It's been three years of continuous support and results from U-Turn Digital Media. They’ve helped shape our brand's presence digitally and continue to play a vital role in our growth story.",
  },
];

const Customers = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <>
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
            Testimonials
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <a href="/">Home</a>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  Testimonials
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </motion.div>
      <section className="testimonial-slider pb-5 slide">
        <h2 className="slider-title">What Clients Says</h2>
        <p className="slider-subtitle">
          Real impact, real people, real success.
        </p>
        <hr />

        <div className="slider-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="testimonial-box"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6 }}
            >
              <p className="testimonial-text">"{testimonials[index].review}"</p>
              <h3 className="testimonial-name">{testimonials[index].name}</h3>
              <p className="testimonial-role">{testimonials[index].role}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="slider-buttons">
          <button onClick={handlePrev}>
            <FaArrowLeft />
          </button>
          <button onClick={handleNext}>
            <FaArrowRight />
          </button>
        </div>
      </section>
      <Footer />
      <ScrollToTop />
    </>
  );
};

export default Customers;
