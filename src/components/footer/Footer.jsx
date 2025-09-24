import React from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { FaTwitter } from 'react-icons/fa';
import './footer.css';

const Footer = () => {
  
  let getYear = () => {
    let currentYear = new Date().getFullYear();
    return currentYear;
  };
  
  return (
    <footer>
      <a href="#home" className="footer__logo">Wajih-Ul-Hassan</a>
      <ul className="permalinks">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Skills</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="footer__socials">
      <a href="https://www.linkedin.com/in/wajih-ul-hassan-shopify-executive/" target="_blank" rel="noreferrer" ><BsLinkedin /></a>
      <a href="https://x.com/WajihullHassan?t=xhZrq--3AD9yRAYsddQP-g&s=09" target="_blank" rel="noreferrer" ><FaTwitter /></a>
      </div>
      <div className="footer__copyright">
        <small>&copy; {getYear()}. All rights reserved.</small>
      </div>
    </footer>
  )
}

export default Footer
