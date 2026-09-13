import React, { useState } from "react";
import "./Customers.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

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
    <section className="testimonial-slider pb-5">
      <motion.h2
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: "0.5" }}
        className="slider-title"
      >
        What Clients Says
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: "0.75" }}
        className="slider-subtitle"
      >
        Real impact, real people, real success.
      </motion.p>
      <hr />

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: "0.9" }}
        className="slider-wrapper"
      >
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
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: "0.5" }}
        className="slider-buttons"
      >
        <button onClick={handlePrev}>
          <FaArrowLeft />
        </button>
        <button onClick={handleNext}>
          <FaArrowRight />
        </button>
      </motion.div>
    </section>
  );
};

export default Customers;
