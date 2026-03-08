import React from "react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h3 className="footer-logo">ScriptWave</h3>

        <p className="footer-text">
          Building modern web experiences with creativity and code.
        </p>

        <p className="footer-copy">
          © {new Date().getFullYear()} ScriptWave. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;