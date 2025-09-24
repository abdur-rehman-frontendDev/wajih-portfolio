import React from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { FaTwitter } from 'react-icons/fa';

const HeaderSocials = () => {
  return (
    <div className="header__socials">
      <a href="https://www.linkedin.com/in/wajih-ul-hassan-shopify-executive/" target="_blank" rel="noreferrer" ><BsLinkedin /></a>
      <a href="https://x.com/WajihullHassan?t=xhZrq--3AD9yRAYsddQP-g&s=09" target="_blank" rel="noreferrer" ><FaTwitter /></a>
    </div>
  )
}

export default HeaderSocials