import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footer__text">Developed by Eli Mermelstein </p>
      <p className="footer__text">{new Date().getFullYear()}</p>
    </footer>
  );
};

export default Footer;
