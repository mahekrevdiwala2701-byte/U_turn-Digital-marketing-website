import React, { useState } from "react";
import "./Faq.css";
import faq from "../../assets/faq.jpg";

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="faq-main-container">
      <div className="faq-image-section">
        <img src={faq} alt="FAQ Visual" className="faq" />
      </div>

      <div className="faq-page">
        <div className="faq-wrapper">
          {faqData.map((item, index) => (
            <div className="faq-container" key={index}>
              <div
                className={`faq-question ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => toggleAccordion(index)}
              >
                {item.question}
                <span className="faq-icon">
                  {activeIndex === index ? "-" : "+"}
                </span>
              </div>
              <div
                className="faq-answer-container"
                style={{ maxHeight: activeIndex === index ? "500px" : "0px" }}
              >
                <div className="faq-answer">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const faqData = [
  {
    question: "WHAT SERVICES DO A DIGITAL MARKETING AGENCY PROVIDE?",
    answer: (
      <>
        Digital marketing services are actions that assist a firm advertise
        itself digitally through multiple online marketing platforms. There are
        various services provided by a Digital marketing agency such as
        <ul>
          <li>Facebook Ads Management</li>
          <li>Social Media Marketing Services</li>
          <li>Google Ads Management</li>
          <li>Website Development Services</li>
          <li>Search Engine Optimization</li>
        </ul>
      </>
    ),
  },
  {
    question: "WHO NEEDS DIGITAL MARKETING SERVICES?",
    answer: (
      <>
        Almost everyone requires digital marketing services for an online
        presence. You can easily reach out to your targeted audience through a
        digital channel or another. Digital Marketing is vast and includes
        services such as Search Engine Optimization (SEO), Content Writing,
        Email Marketing, Social Media Optimization (SMO), Pay-Per-Click (PPC),
        and Video Production.
      </>
    ),
  },
  {
    question: "WHAT ARE THE SERVICES PROVIDED BY DIGITAL MARKETING AGENCIES?",
    answer: (
      <>
        Digital Marketing agencies offer various services including SEO, content
        marketing (blogs, articles), downloadable content creation, email
        marketing, social media marketing, pay-per-click (PPC), video
        production, and website design.
      </>
    ),
  },
  {
    question: "HOW CAN I CHOOSE A GOOD DIGITAL MARKETING AGENCY?",
    answer: (
      <>
        <p>
          To choose a good digital marketing agency, consider the following:
        </p>
        <ul>
          <li>Meets your needs and budget</li>
          <li>Understands your goals and objectives</li>
          <li>Provides multiple services</li>
          <li>Transparent about what they offer</li>
        </ul>
      </>
    ),
  },
];
