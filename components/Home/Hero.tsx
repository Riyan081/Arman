"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero: React.FC = () => {
  const holderRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const scrollTriggerInstance = useRef<any>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const holder = holderRef.current;
    const heroImg = imgRef.current;
    if (!holder || !heroImg) return;

    let currentImageIndex = 1;
    const totalImages = 10;
    let isAnimationComplete = false;

    // Start image cycling
    const startCycling = () => {
      if (intervalRef.current) return; // Already cycling
      
      intervalRef.current = window.setInterval(() => {
        if (!isAnimationComplete) {
          currentImageIndex = currentImageIndex >= totalImages ? 1 : currentImageIndex + 1;
          heroImg.src = `/images/work-items/work-item-${currentImageIndex}.jpg`;
        }
      }, 250);
    };

    // Stop image cycling
    const stopCycling = () => {
      if (intervalRef.current) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const initAnimations = () => {
      if (scrollTriggerInstance.current) {
        try {
          scrollTriggerInstance.current.kill();
        } catch (e) {}
      }

      scrollTriggerInstance.current = ScrollTrigger.create({
        trigger: holder,
        start: "top bottom",
        end: "top top",
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(holder.querySelector(".hero-img"), {
            y: `${-110 + 110 * progress}%`,
            scale: 0.25 + 0.75 * progress,
            rotation: -15 + 15 * progress,
          });

          // When animation completes (progress reaches 1)
          if (progress >= 0.99 && !isAnimationComplete) {
            isAnimationComplete = true;
            stopCycling();
          } 
          // When scrolling back up, restart cycling
          else if (progress < 0.99 && isAnimationComplete) {
            isAnimationComplete = false;
            startCycling();
          }
        },
      });
    };

    // Start cycling initially
    startCycling();
    initAnimations();

    const onResize = () => initAnimations();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      stopCycling();
      if (scrollTriggerInstance.current) scrollTriggerInstance.current.kill();
    };
  }, []);

  return (
    <>
      <section className="hero bg-[#EDF1E8] relative w-screen h-screen p-8 flex flex-col justify-center items-center overflow-x-hidden">
        <div className="hero-header-wrapper w-full">
          <div
            className="hero-header hero-header-1 w-full"
            style={{ transform: "translateX(-20%)", position: "relative", zIndex: -1 }}
          >
            <h1 className="text-[20vw] leading-[0.9]">Otis</h1>
          </div>
          <div
            className="hero-header hero-header-2 w-full"
            style={{ transform: "translateX(20%)", position: "relative", zIndex: 2 }}
          >
            <h1 className="text-[20vw] leading-[0.9]">Valen</h1>
          </div>
        </div>

        <div className="hero-footer absolute bottom-0 w-full p-8 flex justify-between items-center">
          <div className="hero-footer-symbols h-4">
            <img src="/images/global/symbols.png" alt="" className="h-4" />
          </div>
          <div className="hero-footer-scroll-down absolute left-1/2 -translate-x-1/2">
            <p className="mn">Pixels by Otis / 2025</p>
          </div>
          <div className="hero-footer-tags">
            <p className="mn">Portfolio Mode: ON</p>
          </div>
        </div>
      </section>

      {/* hero image holder */}
      <section className="hero-img-holder relative w-screen h-screen p-8" ref={holderRef}>
        <div
          className="hero-img w-full h-full overflow-hidden rounded-[2em]"
          style={{ transform: "translateY(-110%) scale(0.25) rotate(-15deg)", border: "0.3em solid var(--fg)" }}
        >
          <img ref={imgRef} src="/images/work-items/work-item-1.jpg" alt="" className="w-full h-full object-cover block" />
        </div>
      </section>
    </>
  );
};

export default Hero;