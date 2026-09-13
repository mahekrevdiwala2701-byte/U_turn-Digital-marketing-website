import React from 'react';
import './icons.css';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';

const SocialSidebar = () => {
  return (
    <div className="social-sidebar">
      <a href="https://www.facebook.com/uturndigitalmedia/" target="_blank" rel="noopener noreferrer" className="icon facebook">
        <FaFacebookF />
      </a>
      <a href="https://www.instagram.com/suturndigitalmedia/" target="_blank" rel="noopener noreferrer" className="icon instagram">
        <FaInstagram />
      </a>
      <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="icon linkedin">
        <FaLinkedinIn />
      </a>
      <a href="https://api.whatsapp.com/send/?phone=9913723476&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="icon whatsapp">
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default SocialSidebar;
