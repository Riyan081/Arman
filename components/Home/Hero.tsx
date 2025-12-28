"use client";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero: React.FC = () => {
  const holderRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const scrollTriggerInstance = useRef<any>(null);
  const cardScrollTrigger = useRef<any>(null);
  const [showCards, setShowCards] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const holder = holderRef.current;
    const heroImg = imgRef.current;
    if (!holder || !heroImg) return;

    let currentImageIndex = 1;
    const totalImages = 10;
    let isAnimationComplete = false;
    let isGapAnimationCompleted = false;
    let isFlipAnimationCompleted = false;

    const startCycling = () => {
      if (intervalRef.current) return;
      
      intervalRef.current = window.setInterval(() => {
        if (!isAnimationComplete) {
          currentImageIndex = currentImageIndex >= totalImages ? 1 : currentImageIndex + 1;
          heroImg.src = `/images/work-items/work-item-${currentImageIndex}.jpg`;
        }
      }, 250);
    };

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

      if (cardScrollTrigger.current) {
        try {
          cardScrollTrigger.current.kill();
        } catch (e) {}
      }

      // Initial hero animation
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

          if (progress >= 0.99 && !isAnimationComplete) {
            isAnimationComplete = true;
            stopCycling();
            setShowCards(true);
          } 
          else if (progress < 0.99 && isAnimationComplete) {
            isAnimationComplete = false;
            startCycling();
            setShowCards(false);
          }
        },
      });

      // Card animation after hero settles
      cardScrollTrigger.current = ScrollTrigger.create({
        trigger: holder,
        start: "top top",
        end: `+=${window.innerHeight * 3}px`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const progress = self.progress;
          
          const cardContainer = holder.querySelector(".card-container");
          const stickyHeader = holder.querySelector(".sticky-header h1");

          if (!cardContainer || !stickyHeader) return;

          // Header fade in - Ends at -100px to position it higher
          if (progress >= 0.1 && progress <= 0.25) {
            const headerProgress = gsap.utils.mapRange(0.1, 0.25, 0, 1, progress);
            const yValue = gsap.utils.mapRange(0, 1, 40, -100, headerProgress);
            const opacityValue = gsap.utils.mapRange(0, 1, 0, 1, headerProgress);

            gsap.set(stickyHeader, {
              y: yValue,
              opacity: opacityValue,
            });
          } else if (progress < 0.1) {
            gsap.set(stickyHeader, {
              y: 40,
              opacity: 0,
            });
          } else if (progress > 0.25) {
            gsap.set(stickyHeader, {
              y: -100,
              opacity: 1,
            });
          }

          // Width animation - start from 90% (matching hero image)
          if (progress <= 0.25) {
            const widthPercentage = gsap.utils.mapRange(0, 0.25, 90, 75, progress);
            gsap.set(cardContainer, { width: `${widthPercentage}%` });
          } else {
            gsap.set(cardContainer, { width: "75%" });
          }
          
          // Border radius animation - smooth transition from 2em to 20px
          if (progress <= 0.25) {
            const borderRadiusValue = gsap.utils.mapRange(0, 0.25, 32, 20, progress);
            gsap.set("#card-1", { borderRadius: `${borderRadiusValue}px 0 0 ${borderRadiusValue}px` });
            gsap.set("#card-2", { borderRadius: "0px" });
            gsap.set("#card-3", { borderRadius: `0 ${borderRadiusValue}px ${borderRadiusValue}px 0` });
          }
          
          // Vertical position - start slightly higher to match hero image
          if (progress <= 0.15) {
            const yValue = gsap.utils.mapRange(0, 0.15, 0, 40, progress);
            gsap.set(cardContainer, { y: yValue });
          } else {
            gsap.set(cardContainer, { y: 40 });
          }

          // Gap, Border Radius, and Scale Animation
          if (progress >= 0.35 && !isGapAnimationCompleted) {
            gsap.to(cardContainer, {
              gap: "20px",
              duration: 0.5,
              ease: "power3.out",
            });

            gsap.to(["#card-1", "#card-2", "#card-3"], {
              borderRadius: "20px",
              scale: 0.9, // <--- ADDED: Reduces size to 90%
              duration: 0.5,
              ease: "power3.out",
            });

            // Remove borders when cards separate
            gsap.to([".card-front", ".card-back"], {
              borderWidth: "0px",
              duration: 0.5,
              ease: "power3.out",
            });

            isGapAnimationCompleted = true;
          } else if (progress < 0.35 && isGapAnimationCompleted) {
            gsap.to(cardContainer, {
              gap: "0px",
              duration: 0.5,
              ease: "power3.out",
            });

            gsap.to("#card-1", {
              borderRadius: "20px 0 0 20px",
              scale: 1, // <--- ADDED: Restore size
              duration: 0.5,
              ease: "power3.out",
            });

            gsap.to("#card-2", {
              borderRadius: "0px",
              scale: 1, // <--- ADDED: Restore size
              duration: 0.5,
              ease: "power3.out",
            });

            gsap.to("#card-3", {
              borderRadius: "0 20px 20px 0",
              scale: 1, // <--- ADDED: Restore size
              duration: 0.5,
              ease: "power3.out",
            });

            // Restore borders when cards come back together
            gsap.to([".card-front", ".card-back"], {
              borderWidth: "0.3em",
              duration: 0.5,
              ease: "power3.out",
            });

            isGapAnimationCompleted = false;
          }

          // Flip animation
          if (progress >= 0.7 && !isFlipAnimationCompleted) {
            gsap.to(".card", {
              rotationY: 180,
              duration: 0.75,
              ease: "power3.inOut",
              stagger: 0.1,
            });

            gsap.to(["#card-1", "#card-3"], {
              y: 30,
              rotationZ: (i) => [-15, 15][i],
              duration: 0.75,
              ease: "power3.inOut",
            });

            isFlipAnimationCompleted = true;
          } else if (progress < 0.7 && isFlipAnimationCompleted) {
            gsap.to(".card", {
              rotationY: 0,
              duration: 0.75,
              ease: "power3.inOut",
              stagger: -0.1,
            });

            gsap.to(["#card-1", "#card-3"], {
              y: 0,
              rotationZ: 0,
              duration: 0.75,
              ease: "power3.inOut",
            });

            isFlipAnimationCompleted = false;
          }
        },
      });
    };

    startCycling();
    initAnimations();

    const onResize = () => initAnimations();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      stopCycling();
      if (scrollTriggerInstance.current) scrollTriggerInstance.current.kill();
      if (cardScrollTrigger.current) cardScrollTrigger.current.kill();
    };
  }, []);

  return (
    <>
      <section className="bg-[#EDF1E8] relative w-screen h-screen p-8 flex flex-col justify-center items-center overflow-x-hidden">
        <div className="hero-header-wrapper w-full">
          <div
            className="hero-header hero-header-1 w-full"
            style={{ transform: "translateX(-20%)", position: "relative", zIndex: 1 }} // <--- FIXED: zIndex 1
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
            <p className="text-sm">Pixels by Otis / 2025</p>
          </div>
          <div className="hero-footer-tags">
            <p className="text-sm">Portfolio Mode: ON</p>
          </div>
        </div>
      </section>

      <section className="relative w-screen h-screen p-8 bg-[#0f0f0f] flex justify-center items-center" ref={holderRef}>
        {!showCards && (
          <div
            className="hero-img w-[90%] h-[90%] overflow-hidden rounded-[2em]"
            style={{ 
              transform: "translateY(-110%) scale(0.25) rotate(-15deg)", 
              border: "0.3em solid #fff"
            }}
          >
            <img 
              ref={imgRef} 
              src="/images/work-items/work-item-1.jpg" 
              alt="" 
              className="w-full h-full object-cover block" 
            />
          </div>
        )}

        {showCards && (
          <>
            <div className="sticky-header absolute top-[20%] left-1/2 -translate-x-1/2  w-full px-8">
              <h1 className="text-4xl md:text-6xl font-medium text-center text-white whitespace-nowrap" style={{ transform: "translateY(40px)", opacity: 0 }}>
                Three pillars with one purpose
              </h1>
            </div>

            <div 
              className="card-container flex w-[90%]"
              style={{ perspective: "1000px" }}
            >
              <div 
                className="card relative flex-1"
                id="card-1"
                style={{ 
                  aspectRatio: "5/7",
                  transformStyle: "preserve-3d",
                  transformOrigin: "top",
                  borderRadius: "32px 0 0 32px",
                }}
              >
                <div 
                  className="card-front absolute w-full h-full rounded-[inherit] overflow-hidden"
                  style={{ backfaceVisibility: "hidden", borderLeft: "0.3em solid #fff",borderTop: "0.3em solid #fff", borderBottom: "0.3em solid #fff" }}
                >
                  <img src="/images/work-items/work-item-1.jpg" alt="" className="w-full h-full object-cover" />
                </div>
                <div 
                  className="card-back absolute w-full h-full rounded-[inherit] overflow-hidden flex justify-center items-center text-center p-8 bg-[#b2b2b2] text-[#0f0f0f]"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    border: "0.3em solid #fff"
                  }}
                >
                  <span className="absolute top-8 left-8 opacity-40">( 01 )</span>
                  <p className="text-2xl md:text-3xl font-medium">Interactive Web Experiences</p>
                </div>
              </div>

              <div 
                className="card relative flex-1"
                id="card-2"
                style={{ 
                  aspectRatio: "5/7",
                  transformStyle: "preserve-3d",
                  transformOrigin: "top",
                  borderLeft: "none",
                  borderRight: "none"
                }}
              >
                <div 
                  className="card-front absolute w-full h-full rounded-[inherit] overflow-hidden"
                  style={{ backfaceVisibility: "hidden", borderTop: "0.3em solid #fff",borderBottom: "0.3em solid #fff"  }}
                >
                  <img src="/images/work-items/work-item-2.jpg" alt="" className="w-full h-full object-cover" />
                </div>
                <div 
                  className="card-back absolute w-full h-full rounded-[inherit] overflow-hidden flex justify-center items-center text-center p-8 bg-[#ce2017] text-white"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    border: "0.3em solid #fff"
                  }}
                >
                  <span className="absolute top-8 left-8 opacity-40">( 02 )</span>
                  <p className="text-2xl md:text-3xl font-medium">Thoughtful Design Language</p>
                </div>
              </div>

              <div 
                className="card relative flex-1"
                id="card-3"
                style={{ 
                  aspectRatio: "5/7",
                  transformStyle: "preserve-3d",
                  transformOrigin: "top",
                  borderRadius: "0 32px 32px 0",
                }}
              >
                <div 
                  className="card-front absolute w-full h-full rounded-[inherit] overflow-hidden"
                  style={{ backfaceVisibility: "hidden", borderRight: "0.3em solid #fff",borderTop: "0.3em solid #fff", borderBottom: "0.3em solid #fff"  }}
                >
                  <img src="/images/work-items/work-item-3.jpg" alt="" className="w-full h-full object-cover" />
                </div>
                <div 
                  className="card-back absolute w-full h-full rounded-[inherit] overflow-hidden flex justify-center items-center text-center p-8 bg-[#2f2f2f] text-white"
                  style={{ 
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    border: "0.3em solid #fff"
                  }}
                >
                  <span className="absolute top-8 left-8 opacity-40">( 03 )</span>
                  <p className="text-2xl md:text-3xl font-medium">Visual Design Systems</p>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default Hero;