import React from "react";
import "./Slider.css";
import { motion } from "framer-motion";

const Slider = () => {
  return (
    <div>
      <div className="slider text-center text-white digi_slider">
        <motion.h1
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.2 }}
        >
          Benefits Of Availing Digital Marketing Services For Your Enterprise
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="pb-5"
        >
          Digital marketing company in India is obviously the helpline of the
          profession today, as it’s hard to believe to grow out without having
          an online presence without the support of a Digital marketing company
          in India. You want to obtain your company objectives as well as
          survive in an ambitious situation, these services are a must-have.
        </motion.p>
        <div className="row">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.3 }}
            className="col-lg-6 col-md-12 col-sm- 12"
          >
            <div className="container">
              <div className="wrapper">
                <div className="data d1">
                  <h1>
                    Be In Touch With The Customers
                    <p>
                      The best way to improve your client age is to explore the
                      internet, which is the gold mine for business now. By
                      expanding your market with the help of digital marketing
                      services in India, you can be in continuous touch with the
                      ever-increasing consumer base out there.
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
              <div className="wrapper">
                <div className="data d2">
                  <h1>
                    Target The Right Leads
                    <p>
                      The selection of digital marketing services in India
                      retrieves powerful tracking and analytic tools for your
                      company. These allow you to recognize and target the right
                      leads which are most suitable to be transformed into your
                      loyal customers.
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
              <div className="wrapper">
                <div className="data d1">
                  <h1>
                    Get Customer Feedback For Constant Improvement
                    <p>
                      Online marketing combines you with the consumers so that
                      you are able to get immediate feedback from them. The
                      feedback gives a basis for constant development so that
                      you can adjust your company to deliver what its customers
                      exactly want.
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
              <div className="wrapper">
                <div className="data d1">
                  <h1>
                    Analyze Your Growth And Fulfilment
                    <p>
                      Digital marketing services in India did not only help your
                      company to grow, but also enables you to analyse its
                      growth and performance over a period of time. These
                      metrics are helpful for forming strategies and plans for
                      the future.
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
              <div className="wrapper">
                <div className="data d1">
                  <h1>
                    Avail The Benefit Of Cross-Channel Reach
                    <p>
                      nternet marketing has many marketing approaches to make
                      your company approachable over multiple channels. This
                      specifies that you can communicate with your customers in
                      many different and powerful ways.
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
            className="col-lg-6 col-md-12 col-sm-12 mt-5 mb-5"
          >
            <div className="container">
              <div className="wrapper">
                <div className="data d1">
                  <h1>
                    Change The Current Plans For Better
                    <p>
                      Digital Marketing Services in India is constantly filled
                      with its methods changing with changing circumstances. By
                      making digital marketing a component of your centre's
                      business strategy, you can make changes for the more
                      reliable and target your customers in the best possible
                      manner.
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
    </div>
  );
};

export default Slider;
