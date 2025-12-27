"use client";
import React from "react";
import "./Footer.css";

import Link from "next/link";
import { Contact } from "lucide-react";

const ContactFooter = () => {
  return (
    <div className="footer">
      <div className="footer-row">
        <div className="footer-contact">
          <h3>
            Let’s Collaborate <br />
            film<span>@</span>nicopalmer.com
          </h3>

          <p className="secondary">
            From short films to full productions — I’m always open to creative
            collaborations. Feel free to reach out anytime.
          </p>

          <Link href="/contact" className="btn">
            Get in Touch
          </Link>
        </div>

        <div className="footer-nav">
          <Link href="/" className="footer-nav-item">
            <span>Home</span>
            <span>&#8594;</span>
          </Link>

          <Link href="/work" className="footer-nav-item">
            <span>Work</span>
            <span>&#8594;</span>
          </Link>

          <Link href="/about" className="footer-nav-item">
            <span>About</span>
            <span>&#8594;</span>
          </Link>

          <Link href="/contact" className="footer-nav-item">
            <span>Contact</span>
            <span>&#8594;</span>
          </Link>

          <Link href="/faq" className="footer-nav-item">
            <span>FAQ</span>
            <span>&#8594;</span>
          </Link>
        </div>
      </div>
      <div className="footer-row">
        <div className="footer-header">
          <h1>Nico</h1>
          <h1>Palmer</h1>
        </div>

        <div className="footer-copyright-line">
          <p className="primary sm">&copy; Nico Palmer 2025</p>
          <p className="primary sm">Website Template by Codegrid</p>
        </div>
      </div>
    </div>
  );
};

export default ContactFooter;
