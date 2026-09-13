import React from "react";
import "./Digital_Ana.css";
import img1 from "../../assets/lysis.jpg";
import img2 from "../../assets/why_digi.jpg";
import { motion } from "framer-motion";
import { FaInstagram, FaYoutube, FaLinkedin, FaGoogle } from "react-icons/fa";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" },
};

const platforms = [
  {
    icon: <FaInstagram />,
    title: "Instagram Strategy & Influence",
    description:
      "From key influencer campaigns to targeted visual marketing, we ensure your brand stands out on Instagram and builds loyal communities.",
  },
  {
    icon: <FaYoutube />,
    title: "YouTube Content & Reach",
    description:
      "Engage audiences with tailored video content and smart promotions. We help boost visibility and drive subscribers.",
  },
  {
    icon: <FaLinkedin />,
    title: "LinkedIn Authority & Outreach",
    description:
      "Build trust with professionals. We craft thought-leadership campaigns and help grow B2B visibility across LinkedIn.",
  },
  {
    icon: <FaGoogle />,
    title: "Facebook & Google Ads",
    description:
      "Maximize ROI with data-driven paid campaigns across Facebook and Google. Drive conversions and generate quality leads.",
  },
];

const Digital_Ana = () => {
  return (
    <section>
      <div className="digi">
        {/* First Row */}
        <div className="digital_analysis_part2">
          <div className="flex-row">
            <div className="flex-col content hover-box">
              <motion.div className="hover-card" whileHover={{ scale: 1.05 }} />
              <div className="heading-wrapper">
                <motion.div
                  className="accent-icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  ✨
                </motion.div>
                <motion.h1 {...fadeInUp}>Digital Analysis</motion.h1>
              </div>
              <motion.hr className="animated-line" {...fadeInUp} />
              <motion.p className="sm:px-0" {...fadeInUp}>
                We design and implement unique lead generation campaigns for our
                clients based on their requirements. The ultimate objective of
                all our lead generation campaigns is to attract prospects and
                convert them into valuable customers of our clients.
              </motion.p>
            </div>

            <div className="flex-col">
              <motion.div
                className="img-wrapper glow-hover"
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <motion.img
                  src={img1}
                  alt="Digital Analysis"
                  className="img1"
                  {...fadeInUp}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="digital_analysis_part2">
          <div className="flex-row">
            <div className="flex-col">
              <motion.div
                className="img-wrapper glow-hover"
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <motion.img
                  src={img2}
                  alt="Why Digital"
                  className="img1"
                  {...fadeInUp} 
                />
              </motion.div>
            </div>

            <div className="flex-col content hover-box">
              <motion.div className="hover-card" whileHover={{ scale: 1.05 }} />
              <div className="heading-wrapper">
                <motion.div
                  className="accent-icon"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ marginRight: "0.5rem" }}
                >
                  ✨
                </motion.div>
                <motion.h1
                  className="heading_2"
                  {...fadeInUp}
                  style={{ display: "inline-block" }}
                >
                  Why Use Digital Marketing?
                </motion.h1>
              </div>
              <motion.hr className="animated-line" {...fadeInUp} />
              <motion.p className="sm:px-0" {...fadeInUp}>
                A strategy is created where you receive Performance, Growth and
                Success. The word Digital Marketing is not just a basic online
                marketing solution, but it’s a technical term where it targets
                eternal benefits.
              </motion.p>
            </div>
          </div>
        </div>
      </div>

      <div className="expertise-section">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "0.3" }}
          className="expertise-heading"
        >
          U-Turn Digital Media Expertise
        </motion.h2>
        <hr />
        <motion.p
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "0.5" }}
          className="expertise-subtitle"
        >
          We blend cutting-edge digital methods with sharp marketing insight to
          help your brand shine.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "1" }}
          className="cards-container"
        >
          {platforms.map((item, index) => (
            <div key={index} className="expertise-card">
              <div className="hover-bg"></div>
              <div className="card-content">
                <div className="card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <hr />
                <p>{item.description}</p>
                <span className="read-more">
                  <a href="/Management">Learn more →</a>
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Digital_Ana;
