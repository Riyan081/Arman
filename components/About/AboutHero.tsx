"use client";
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const AboutHero = () => {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const scrollTriggerInstances = useRef<gsap.plugins.ScrollTrigger[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const initAnimations = () => {
      scrollTriggerInstances.current.forEach((instance) => {
        if (instance) instance.kill();
      });
      scrollTriggerInstances.current = [];

      if (window.innerWidth > 1000) {
        const portraitAnimation = gsap.to(portraitRef.current, {
          y: -200,
          rotation: -25,
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        });
        scrollTriggerInstances.current.push(portraitAnimation.scrollTrigger);
      }
    };

    initAnimations();

    const handleResize = () => {
      initAnimations();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      scrollTriggerInstances.current.forEach((instance) => {
        if (instance) instance.kill();
      });
    };
  }, []);

  return (
    <section ref={heroRef} className="about-hero-section">
      <style>{`
        :root {
          --fg: #1a1a1a;
          --bg: #f5f5f5;
          --accent1: #ffd700;
          --accent3: #ff6b6b;
        }

        .about-hero-section {
          position: relative;
          width: 100%;
          max-width: 100%;
          height: 100svh;
          margin: 0;
          padding: 8em 2em 6em 2em;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          background-color: var(--fg);
          color: var(--bg);
          overflow: hidden;
          box-sizing: border-box;
        }

        .about-hero-section * {
          box-sizing: border-box;
        }

        .about-hero-section .about-hero-header {
          text-align: center;
          width: 100%;
        }

        .about-hero-section .about-hero-header h1 {
          font-size: 7.5rem;
          margin: 0;
          line-height: 1;
          font-weight: 700;
        }

        .about-hero-section .about-hero-bio {
          text-align: center;
          width: 50%;
          max-width: 100%;
          display: flex;
          flex-direction: column;
          gap: 2em;
        }

        .about-hero-section .about-hero-bio p {
          margin: 0;
          font-size: 1.2rem;
          line-height: 1.6;
        }

        .about-hero-section .about-hero-bio .ss {
          font-size: 1.4rem;
        }

        .about-hero-section .about-hero-bio .mn {
          font-size: 1rem;
          opacity: 0.7;
          font-style: italic;
        }

        .about-hero-section .about-hero-portrait {
          position: absolute;
          top: 55%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(10deg);
          width: 15%;
          aspect-ratio: 5/7;
          border-radius: 1em;
          overflow: hidden;
          border: 0.25em solid var(--accent3);
          outline: 0.25em solid var(--accent1);
        }

        .about-hero-section .about-hero-portrait img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        @media (max-width: 1000px) {
          .about-hero-section {
            padding: 8em 1.5em 4em 1.5em;
          }

          .about-hero-section .about-hero-header h1 {
            font-size: 4rem;
          }

          .about-hero-section .about-hero-bio {
            width: 100%;
            padding: 0 1em;
          }

          .about-hero-section .about-hero-bio p {
            font-size: 1rem;
          }

          .about-hero-section .about-hero-bio .ss {
            font-size: 1.2rem;
          }

          .about-hero-section .about-hero-portrait {
            width: 25%;
            top: 50%;
            transform: translate(-50%, -50%) rotate(0deg);
          }

          .about-hero-section .about-hero-portrait img {
            position: absolute;
            height: 110%;
          }
        }
      `}</style>

      <div className="about-hero-header">
        <h1>This is</h1>
        <h1>Otis Valen</h1>
      </div>

      <div className="about-hero-bio">
        <p className="ss">
          I'm a digital designer who thrives on color chaos, joyful details,
          and ideas that make you tilt your head and grin. My work blends
          playful thinking with clean execution — whether it's a brand, a
          website, or a weird little concept that shouldn't work (but totally
          does). If it moves, clicks, scrolls, or shimmers — I'm into it.
        </p>
        <p className="mn">Inside my head / slightly filtered</p>
      </div>

      <div ref={portraitRef} className="about-hero-portrait">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=560&fit=crop"
          alt="Otis Valen portrait"
        />
      </div>
    </section>
  );
};

export default AboutHero;