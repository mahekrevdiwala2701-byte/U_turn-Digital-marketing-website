import React from "react";
import "./Footer.css";
import logo from "../../assets/logo.png";
import {
  FaFacebook,
  FaWhatsapp,
  FaInstagram,
  FaPhoneAlt,
  FaTelegram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <div className="footer_section">
        <div className="row text-center text-white">
          <div className="col-lg-3 col-md-6 col-sm-12 col1">
            <a href="/"><img src={logo} alt="U-Turn Logo" className="logo" /></a>
            <p className="logo_text">
              We don't just market; we elevate brands in the digital realm. As a
              cutting-edge digital marketing agency, we specialize in creating
              impactful strategies that drive results.
            </p>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-12 col1">
            <h3 className="pb-4">Quick Links</h3>
            <hr />
            <p><a href="/">Home</a></p>
            <p><a href="/About_us">About</a></p>
            <p><a href="/Digital_marketing">Services</a></p>
            <p><a href="/Testimonials">Testimonial</a></p>
            <p><a href="/Contact">Contact</a></p>
            <p className="pb-5"><a href="/Free_Con">Free Consultation</a></p>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-12 col1">
            <h3 className="pb-4">Services</h3>
            <hr />
            <p><a href="/Digital_marketing">Digital Marketing</a></p>
            <p><a href="/Google_Ads">Google Ads Services</a></p>
            <p><a href="/Branding">Branding Service</a></p>
            <p><a href="/FB">FB and Insta Ads</a></p>
            <p><a href="/SEO">SEO Services</a></p>
            <p className="pb-5"><a href="/Management">Social Media Management</a></p>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-12 col1">
            <h3 className="pb-4">Policies</h3>
            <hr />  
            <p><a href="/Privacy">Privacy-Policy</a></p>
            <p><a href="/Terms_Con">Terms & Condition</a></p>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-12 col1">
            <h3 className="pb-4">Contact us</h3>
            <hr />
            <p className="address">
              411-412, Rajhans Platinum Plaza, Canal Road, Adajan Surat-395009
            </p>
            <p><a href="mailto:hello@uturnmedia.in">hello@uturnmedia.in</a></p>
            <p><a href="tel:+919913723476"><FaPhoneAlt /> +91 9913723476</a></p>

            <div className="social-icons">
              <a href="https://www.facebook.com/uturndigitalmedia/"><FaFacebook className="icon fb" /></a>
              <a href="https://www.instagram.com/suturndigitalmedia/"><FaInstagram className="icon insta" /></a>
              <a href="https://www.linkedin.com/"><FaTelegram className="icon telegram" /></a>
              <a href="https://api.whatsapp.com/send/?phone=9913723476&text&type=phone_number&app_absent=0"><FaWhatsapp className="icon google" /></a>
            </div>
          </div>

          <div className="line">
            <hr />
            <p>Copyright © 2021 All rights reserved By U-Turn Digital Media LLP.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;

