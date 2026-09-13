import React, { useEffect } from "react";
import "./Counting.css";
import back from "../../assets/back.png";
import { motion } from "framer-motion";

const Counting = () => {
  useEffect(() => {
    function counter(className, start, end, duration) {
      let obj = document.querySelector(className);
      if (!obj) return; // Safety check
      let current = start;
      const range = end - start;
      const increment = end > start ? 1 : -1;
      const step = Math.abs(Math.floor(duration / range));
      const timer = setInterval(() => {
        current += increment;
        obj.textContent = current;
        if (current === end) clearInterval(timer);
      }, step);
    }

    counter(".count1", 0, 90, 7000);
    counter(".count2", 0, 100, 7000);
    counter(".count3", 0, 12, 7000);
  }, []);
  return (
    <div className="back_cover text-center text-white counting_sec">
      <motion.h1
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: 0.2 }} className="heading3"
      >
        Digital Marketing
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: 0.2 }}
      >
        One way to ensure that you are present on the web is with a customized
        digital marketing strategy Most digital marketing strategies and
        campaigns have the following objectives:
      </motion.p>
      <div className="back_img1">
        <div className="row">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.3 }}
            className="col-lg-4"
          >
            <div className="container">
              <div className="wrapper w1">
                <div className="data d_1">
                  <h1>
                    <i className="fas fa-chart-line"></i>
                  </h1>
                  <h1>
                    <span className="count1">+</span>
                    <span className="plus">+</span>
                  </h1>
                  <h1>Digital Marketing</h1>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.4 }}
            className="col-lg-4"
          >
            <div className="container">
              <div className="wrapper w1">
                <div className="data d2">
                  <h1>
                    <i class="fas fa-users"></i>
                  </h1>
                  <h1>
                    <span className="count2">+</span>
                    <span className="plus">+</span>
                  </h1>
                  <h1>Social Media</h1>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.5 }}
            className="col-lg-4"
          >
            <div className="container">
              <div className="wrapper w1">
                <div className="data d3">
                  <h1>
                    <i class="fas fa-briefcase"></i>
                  </h1>
                  <h1>
                    <span className="count3">+</span>
                    <span className="plus">+</span>
                  </h1>
                  <h1>Years in Business</h1>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Counting;
