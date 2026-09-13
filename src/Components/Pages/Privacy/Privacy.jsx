import React from "react";
import Navbar from "../../Navbar/Navbar";
import { motion } from "framer-motion";
import Footer from "../../Footer/Footer";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import "./Privacy.css";

const Privacy = () => {
  return (
    <div className="privacy_section">
      <Navbar color="black" />
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: 0.5 }}
        className="back_img_container"
      >
        <div className="back_img">
          <div className="hover_text">
            Privacy Policy
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <a href="/">Home</a>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  Privacy Policy
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </motion.div>
      <div className="pt-5">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "0.3" }}
          className="expertise-heading pb-4"
        >
          Privacy Policy
        </motion.h2>
        <hr className="mission_hr" />
        <div className="privacy_text">
          <motion.p
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
            className="pb-3"
          >
            U Turn Digital Media LLP. is the operator and licensee of
            www.uturnmedia.in (Website). You can be in touch with U Turn Digital
            Media LLP. One of the top priorities of U Turn Digital Media LLP. is
            the protection and security of our customer's personal information
            who place an order on our website. This online Privacy Policy
            discloses U Turn Digital Media LLP. information practices for this
            Website and subscriber / membership based services (Services)
            including the type of information being collected, method of such
            information collection, use of such information and sharing of such
            information with third parties. We have designed a Privacy Policy in
            such a way that is referred to as “we,” “us,” or “our” while users
            are referred to as “you”, “your” or “user”.
          </motion.p>
          <hr />
          <motion.ul
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
          >
            <li>
              <h2>Modification in Privacy Policy</h2>
            </li>
            <p>
              www.uturnmedia.in possess full rights to update/modify the privacy
              at any point of time in the Privacy Policy section of the website.
              The updated privacy policy will be immediately applicable on our
              website once it gets lived. We will suggest you to go through our
              privacy policy periodically which provides updating information
              about the usage of our website.
            </p>
            <hr />
          </motion.ul>
          <motion.ul
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
          >
            <li>
              <h2>Use of your information collected</h2>
            </li>
            <p>
              U Turn Digital Media LLP. reserves all rights for the information
              collected on the website. As per our standards, the information
              collected by U Turn Digital Media LLP. Ltd. shall be used to
              contact you about the Website and Website related news and
              Services available on the Website; monitor and improve the
              Website; calculate the number of visitors to the Website and to
              know the geographical locations of the visitors; update you on for
              the special offers which are running on our Website to provide you
              a smooth shopping experience.
            </p>
            <p>
              U Turn Digital Media LLP. does not provide any permission to use
              our website to unrecognized persons or organization to use any
              information that U Turn Digital Media LLP. may collect from you
              through this Website.{" "}
            </p>
            <hr />
          </motion.ul>
          <motion.ul
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
          >
            <li>
              <h2>About communication and updates:</h2>
            </li>
            <p>
              Our customer care team has all rights to sent you the information
              about the latest updates, new offers, any occasional sale which we
              introduce on our website.
            </p>
            <hr />
          </motion.ul>
          <motion.ul
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
          >
            <li>
              <h2>Third Parties</h2>
            </li>
            <p>
              We may pass your information to other companies which is in our
              group. We may also pass your details to our agents and suppliers
              to help us with any of our uses of your data set out in our
              Privacy Policy. For example, we may use third parties to assist us
              with delivering products to you, to help us to collect payments
              from you, to analyze data and to provide us with marketing or
              customer service assistance. We may exchange information with
              third parties for the purposes of fraud protection and credit risk
              reduction. Other than as set out in this Privacy Policy, we shall
              NOT sell or disclose your personal data to third parties without
              obtaining your prior consent unless this is necessary for the
              purposes set out in this Privacy Policy or unless we are required
              to do so by law. The Site may contain advertising of third parties
              and links to other sites or frames of other sites. Please be aware
              that we are not responsible for the privacy practices or content
              of those third parties or other sites, nor for any third party to
              whom we transfer your data in accordance with our Privacy Policy.
            </p>
            <hr />
          </motion.ul>
          <motion.ul
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
          >
            <li>
              <h2>Cookies</h2>
            </li>
            <p>
              Acceptance of cookies is not mandatory for visiting the Site.
              However, it is our duty that we would like to point out that the
              some functionality on the Site because placing of order is only
              possible with the activation of cookies. Cookies are tiny text
              files which identify your computer to our server as a unique user
              when you visit certain pages on the Site and they are stored by
              your Internet browser on your computer’s hard drive. Cookies can
              be used to recognize your Internet Protocol address (IP address),
              saving you time while you are on, or want to enter, the Site. We
              only use cookies for your convenience in using the Site (for
              example to remember who you are when you want to amend your
              shopping cart without having to re-enter your email address) and
              not for obtaining or using any other information about you (for
              example targeted advertising). Your browser may not set to accept
              cookies, but this would restrict your use of the Site.
            </p>
            <p>
              Our website use latest technology such as Google Analytics from
              which data is collected and stored for marketing and optimization
              purposes and data use profiles are prepared under a pseudonym. For
              this, Cookies may be used for this. The cookies enable recognition
              of the Internet browser.
            </p>
            <hr />
          </motion.ul>
          <motion.ul
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
          >
            <li>
              <h2>Consent</h2>
            </li>
            <p>
              Our website will also contain those links which will redirect you
              to other website. So, in case if you left our website then you
              will considered to follow the privacy policy of other website and
              our privacy policy will no longer applicable to you.
            </p>
            <hr />
          </motion.ul>
          <motion.p
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", delay: "0.4" }}
            className="pb-5"
          >
            While browsing or using of our website, it automatically indicates
            your agreement to the terms of our privacy policy. U Turn Digital
            Media LLP. has full rights to add, modify, delete, and change any
            other portion of our privacy policy at any point of time.
          </motion.p>
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Privacy;
