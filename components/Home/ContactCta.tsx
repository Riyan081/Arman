"use client";
import { useEffect, useRef, useState } from 'react';

const ContactCta = () => {
  return (
    <>
      <style>{`
        .contact-cta {
          position: relative;
          width: 100vw;
          height: 100svh;
          padding: 2em;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .contact-cta .contact-button {
          position: relative;
          width: 60%;
          height: 300px;
          border: 0.75em solid #000;
          border-radius: 20em;
          background: linear-gradient(
            45deg,
            #ed6a5a,
            #f4f1bb,
            #9bc1bc,
            #5d576b
          );
          background-size: 400% 400%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 8px;
          transition: transform 0.2s ease;
          animation: gradientMove 10s ease-in-out infinite;
          box-shadow: 10px 10px 0px 5px #000000;
          overflow: hidden;
          cursor: pointer;
        }

        .contact-cta a {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 100%;
          height: 100%;
          z-index: 2;
        }

        .contact-cta .contact-button::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 200%;
          height: 100%;
          background: repeating-linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.125) 0px,
            rgba(0, 0, 0, 0.125) 15px,
            transparent 15px,
            transparent 30px
          );
          animation: stripeMove 30s linear infinite;
        }

        .contact-cta .contact-text-small {
          position: relative;
          z-index: 1;
        }

        .contact-cta .contact-text-small p {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.125;
        }

        .contact-cta .contact-text-large {
          position: relative;
          z-index: 1;
        }

        .contact-cta .contact-text-large h1 {
          font-size: 7rem;
          text-transform: uppercase;
          font-weight: 900;
          font-style: italic;
          line-height: 0.95;
        }

        @keyframes gradientMove {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes stripeMove {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        @media (max-width: 1000px) {
          .contact-cta {
            height: max-content;
            padding: 8em 2em;
          }

          .contact-cta .contact-button {
            width: 95%;
            height: 250px;
            gap: 1em;
            border-radius: 2em;
          }

          .contact-cta .contact-text-small {
            width: 75%;
            text-align: center;
          }

          .contact-cta .contact-text-large h1 {
            font-size: 3rem;
          }
        }
      `}</style>

      <section className="contact-cta">
        <div className="contact-button">
          <a href="/contact"></a>
          <div className="contact-text-small">
            <p>Collabs, or cosmic brainstorms welcome</p>
          </div>
          <div className="contact-text-large">
            <h1>Hit Me Up</h1>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactCta;