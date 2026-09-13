import React from "react";
import "./Cards.css";
import {
  FaBullhorn,
  FaPalette,
  FaFacebookSquare,
  FaSearch,
  FaChartLine,
  FaShareAlt,
} from "react-icons/fa";
import { SiGoogleads } from "react-icons/si";
import { motion } from "framer-motion";

const services = [
  {
    icon: <FaBullhorn />,
    title: "Digital Marketing",
    desc: "Boost your brand visibility and conversions through strategic online campaigns including SEO, email, and content marketing.",
  },
  {
    icon: <SiGoogleads />,
    title: "Google Ads Services",
    desc: "Launch targeted ad campaigns on Google to increase your reach and drive qualified traffic to your website.",
  },
  {
    icon: <FaPalette />,
    title: "Branding",
    desc: "Craft a unique and consistent brand identity that builds trust, recognition, and emotional connection with your audience.",
  },
  {
    icon: <FaFacebookSquare />,
    title: "Facebook & Instagram Ads",
    desc: "Engage your ideal audience through compelling ad creatives and optimized targeting on Facebook and Instagram.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Services",
    desc: "Improve your website’s ranking on search engines and attract organic traffic with expert keyword strategies and audits.",
  },
  {
    icon: <FaShareAlt />,
    title: "Social Media Services",
    desc: "Grow your presence on platforms like LinkedIn, Twitter, and more with engaging posts, stories, and influencer strategies.",
  },
];

const Services = () => {
  return (
    <section className="services-section">
      <div className="services-grid">
        {services.map((service, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: 0.6 }}
            key={idx}
            className="service-card"
          >
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
