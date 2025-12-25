"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FeaturedWork: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const imagesRef = useRef<HTMLElement | null>(null);
  const titlesRef = useRef<HTMLElement | null>(null);
  const scrollTriggerInstance = useRef<any>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const initAnimations = () => {
      if (!containerRef.current) return;
      if (window.innerWidth <= 1000) {
        if (scrollTriggerInstance.current) {
          scrollTriggerInstance.current.kill();
          scrollTriggerInstance.current = null;
        }
        return;
      }

      if (scrollTriggerInstance.current) {
        scrollTriggerInstance.current.kill();
      }

      const indicatorContainer = containerRef.current.querySelector(
        ".featured-work-indicator"
      ) as HTMLElement;
      if (!indicatorContainer) return;
      indicatorContainer.innerHTML = "";

      for (let section = 1; section <= 5; section++) {
        const sectionNumber = document.createElement("p");
        sectionNumber.className = "mn";
        sectionNumber.textContent = `0${section}`;
        indicatorContainer.appendChild(sectionNumber);

        for (let i = 0; i < 10; i++) {
          const indicator = document.createElement("div");
          indicator.className = "indicator";
          indicatorContainer.appendChild(indicator);
        }
      }

      const featuredCardPosSmall = [
        { y: 100, x: 1000 },
        { y: 1500, x: 100 },
        { y: 1250, x: 1950 },
        { y: 1500, x: 850 },
        { y: 200, x: 2100 },
        { y: 250, x: 600 },
        { y: 1100, x: 1650 },
        { y: 1000, x: 800 },
        { y: 900, x: 2200 },
        { y: 150, x: 1600 },
      ];

      const featuredCardPosLarge = [
        { y: 800, x: 5000 },
        { y: 2000, x: 3000 },
        { y: 240, x: 4450 },
        { y: 1200, x: 3450 },
        { y: 500, x: 2200 },
        { y: 750, x: 1100 },
        { y: 1850, x: 3350 },
        { y: 2200, x: 1300 },
        { y: 3000, x: 1950 },
        { y: 500, x: 4500 },
      ];

      const featuredCardPos =
        window.innerWidth >= 1600 ? featuredCardPosLarge : featuredCardPosSmall;

      const featuredTitles = titlesRef.current as HTMLElement;
      const moveDistance = window.innerWidth * 4;

      const imagesContainer = imagesRef.current as HTMLElement;
      if (!imagesContainer || !featuredTitles) return;
      imagesContainer.innerHTML = "";

      for (let i = 1; i <= 10; i++) {
        const featuredImgCard = document.createElement("div");
        featuredImgCard.className = `featured-img-card featured-img-card-${i}`;

        const img = document.createElement("img");
        img.src = `/images/work-items/work-item-${i}.jpg`;
        img.alt = `featured work image ${i}`;
        featuredImgCard.appendChild(img);

        const position = featuredCardPos[i - 1];

        gsap.set(featuredImgCard, {
          x: position.x,
          y: position.y,
        });

        imagesContainer.appendChild(featuredImgCard);
      }

      const featuredImgCards = imagesContainer.querySelectorAll(
        ".featured-img-card"
      );
      featuredImgCards.forEach((featuredImgCard) => {
        gsap.set(featuredImgCard, { z: -1500, scale: 0 });
      });

      scrollTriggerInstance.current = ScrollTrigger.create({
        trigger: ".featured-work",
        start: "top top",
        end: `+=${window.innerHeight * 5}px`,
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const xPosition = -moveDistance * self.progress;
          gsap.set(featuredTitles, { x: xPosition });

          featuredImgCards.forEach((featuredImgCard, index) => {
            const staggerOffset = index * 0.075;
            const scaledProgress = (self.progress - staggerOffset) * 2;
            const individualProgress = Math.max(0, Math.min(1, scaledProgress));
            const newZ = -1500 + (1500 + 1500) * individualProgress;
            const scaleProgress = Math.min(1, individualProgress * 10);
            const scale = Math.max(0, Math.min(1, scaleProgress));

            gsap.set(featuredImgCard as HTMLElement, { z: newZ, scale: scale });
          });

          const indicators = containerRef.current!.querySelectorAll(
            ".indicator"
          );
          const totalIndicators = indicators.length;
          const progressPerIndicator = 1 / totalIndicators;

          indicators.forEach((indicator, index) => {
            const indicatorStart = index * progressPerIndicator;
            const indicatorOpacity = self.progress > indicatorStart ? 1 : 0.2;

            gsap.to(indicator as HTMLElement, {
              opacity: indicatorOpacity,
              duration: 0.3,
            });
          });
        },
      });
    };

    initAnimations();
    const onResize = () => initAnimations();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      if (scrollTriggerInstance.current) scrollTriggerInstance.current.kill();
    };
  }, []);

  return (
    <section className="page home-page featured-work" ref={containerRef}>
      <div className="featured-images" ref={imagesRef}></div>

      <div className="featured-titles" ref={titlesRef}>
        <div className="featured-title-wrapper">
          <h1 className="featured-title">Work Playground</h1>
        </div>

        <div className="featured-title-wrapper">
          <div className="featured-title-img">
            <img src="/images/work-items/work-item-1.jpg" alt="" />
          </div>
          <h1 className="featured-title">Cosmic Deli</h1>
        </div>

        <div className="featured-title-wrapper">
          <div className="featured-title-img">
            <img src="/images/work-items/work-item-2.jpg" alt="" />
          </div>
          <h1 className="featured-title">Skull Pop 7</h1>
        </div>

        <div className="featured-title-wrapper">
          <div className="featured-title-img">
            <img src="/images/work-items/work-item-3.jpg" alt="" />
          </div>
          <h1 className="featured-title">Red Dot Mission</h1>
        </div>

        <div className="featured-title-wrapper">
          <div className="featured-title-img">
            <img src="/images/work-items/work-item-4.jpg" alt="" />
          </div>
          <h1 className="featured-title">Sweetbones</h1>
        </div>
      </div>

      <div className="featured-work-indicator"></div>

      <div className="featured-work-footer">
        <p className="mn">Visual Vault [ 10 ]</p>
        <p className="mn">///////////////////</p>
        <p className="mn">
          <a href="/work">Browse Full Bizarre</a>
        </p>
      </div>

      <style jsx global>{`
        /* --- pasted CSS (kept same values) --- */
        .hero { position: relative; width: 100vw; height: 100svh; padding: 2em; display: flex; flex-direction: column; justify-content: center; align-items: center; overflow-x: hidden; }
        .hero .hero-header h1 { font-size: 20vw; line-height: 0.9; }
        .hero .hero-header.hero-header-1 { position: relative; transform: translateX(-20%); z-index: -1; }
        .hero .hero-header.hero-header-2 { position: relative; transform: translateX(20%); z-index: 2; }
        .hero .hero-footer { position: absolute; width: 100%; bottom: 0; padding: 2em; display: flex; justify-content: space-between; }
        .hero .hero-footer .hero-footer-scroll-down { position: absolute; left: 50%; transform: translateX(-50%); }
        .hero .hero-footer .hero-footer-symbols { height: 1rem; }

        .hero-img-holder { position: relative; width: 100vw; height: 100svh; padding: 2em; }
        .hero-img-holder .hero-img { position: relative; width: 100%; height: 100%; transform: translateY(-110%) scale(0.25) rotate(-15deg); border: 0.3em solid var(--fg); border-radius: 2em; overflow: hidden; }

        .featured-work { position: relative; width: 100vw; height: 100svh; overflow: hidden; }
        .featured-work .featured-titles { position: relative; width: 500vw; height: 100vh; display: flex; will-change: transform; }
        .featured-work .featured-title-wrapper { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; }
        .featured-title-img { position: relative; top: 0px; width: calc(100% - 4em); height: 150px; border: 0.2em solid var(--fg); border-radius: 1em; overflow: hidden; display: none; }
        .featured-work .featured-title-wrapper h1 { text-align: center; transform: translateY(-0.5em); }
        .featured-work .featured-images { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 200vw; height: 200vh; transform-style: preserve-3d; perspective: 500px; }
        .featured-work .featured-img-card { position: absolute; width: 300px; height: 300px; border-radius: 2em; overflow: hidden; }
        .featured-work .featured-work-indicator { position: absolute; top: 50%; right: 2em; transform: translate(0%, -50%); width: 2rem; height: max-content; padding: 1.25rem 0.65rem; background-color: var(--fg); color: var(--bg); border-radius: 40px; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 0.35rem; z-index: 10; }
        .featured-work .featured-work-indicator .indicator { width: 100%; height: 1.5px; background-color: var(--bg); opacity: 0.2; }
        .featured-work .featured-work-footer { position: absolute; bottom: 0; width: 100%; padding: 2em; display: flex; justify-content: space-between; align-items: center; z-index: 2; }

        @media (max-width: 1000px) {
          .featured-work { padding: 4em 0; }
          .featured-work, .featured-work .featured-titles { height: max-content; }
          .featured-work .featured-title-wrapper { gap: 1em; }
          .featured-work .featured-title-wrapper:nth-child(1) { margin-bottom: 2em; }
          .featured-work .featured-title-wrapper h1 { transform: translateY(0); width: 75%; }
          .featured-work .featured-work-footer { position: relative; margin-top: 4em; justify-content: center; }
          .featured-work .featured-work-footer p:nth-child(1), .featured-work .featured-work-footer p:nth-child(2) { display: none; }
          .featured-work .featured-work-indicator { display: none; }
          .featured-work .featured-images { display: none; }
          .featured-title-img { display: block; }
          .featured-work .featured-titles { width: 100vw; flex-direction: column; gap: 2em; }
        }
      `}</style>
    </section>
  );
};

export default FeaturedWork;
