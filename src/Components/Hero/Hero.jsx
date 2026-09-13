import React from "react";
import "./Hero.css";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      delayChildren: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-gradient" />

      <motion.div
        className="hero-card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="hero-tagline" variants={itemVariants}>
          Creative | Strategic | Impactful
        </motion.p>

        <motion.h1 className="hero-title" variants={itemVariants}>
          We Are <span>U-TURN</span> DIGITAL MEDIA
        </motion.h1>

        <motion.p className="hero-subtitle" variants={itemVariants}>
          Your Growth, Our Mission
        </motion.p>
        <a href="/Contact">
          <motion.button
            className="hero-btn"
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 4px 20px rgba(255, 221, 87, 0.6)",
            }}
          >
            Get Started
          </motion.button>
        </a>
      </motion.div>

      {/* Floating animation blobs */}
      <div className="floating-blob blob1"></div>
      <div className="floating-blob blob2"></div>
    </div>
  );
};

export default Hero;
