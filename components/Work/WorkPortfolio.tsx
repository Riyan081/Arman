"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const workItems = [
  { id: 1, title: 'Cosmic Deli', subtitle: 'Character Design', img: '/images/work-items/work-item-1.jpg' },
  { id: 2, title: 'Skull Pop 7', subtitle: 'Color Exploration', img: '/images/work-items/work-item-2.jpg' },
  { id: 3, title: 'Room 404', subtitle: '3D Composition', img: '/images/work-items/work-item-3.jpg' },
  { id: 4, title: 'Red Dot Mission', subtitle: 'Narrative Design', img: '/images/work-items/work-item-4.jpg' },
  { id: 5, title: 'Sweetbones', subtitle: 'Editorial Illustration', img: '/images/work-items/work-item-5.jpg' },
  { id: 6, title: 'Carnival Bloom 31', subtitle: 'Pattern Design', img: '/images/work-items/work-item-6.jpg' },
  { id: 7, title: 'Soft Noise', subtitle: 'Typography Play', img: '/images/work-items/work-item-7.jpg' },
  { id: 8, title: 'Cloud Valley Echo', subtitle: 'Creative Direction', img: '/images/work-items/work-item-8.jpg' },
  { id: 9, title: 'Heartbyte', subtitle: 'Logo Concept', img: '/images/work-items/work-item-9.jpg' },
  { id: 10, title: 'Orbit Quilt', subtitle: 'Digital Collage', img: '/images/work-items/work-item-10.jpg' },
];

const WorkPortfolio = () => {
  const headerContentRef = useRef(null);
  const headerTitleRefs = useRef([]);
  const profileIconRef = useRef(null);
  const arrowIconRef = useRef(null);
  const workItemsRef = useRef([]);
  const scrollTriggersRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animations
      gsap.set(profileIconRef.current, { scale: 0 });
      gsap.set(arrowIconRef.current, { scale: 0 });

      // Animate the "Feast your eyes, friend" text
      const feastText = new SplitText(headerContentRef.current, {
        type: 'lines',
        linesClass: 'line-child',
      });

      // Animate both title lines
      const titleText1 = new SplitText(headerTitleRefs.current[0], {
        type: 'lines',
        linesClass: 'line-child',
      });

      const titleText2 = new SplitText(headerTitleRefs.current[1], {
        type: 'lines',
        linesClass: 'line-child',
      });

      gsap.set([feastText.lines, titleText1.lines, titleText2.lines], { y: '120%' });

      const headerTl = gsap.timeline({ delay: 0.75 });

      headerTl
        .to(profileIconRef.current, {
          scale: 1,
          duration: 1,
          ease: 'power4.out',
        })
        .to(
          feastText.lines,
          {
            y: '0%',
            duration: 1,
            ease: 'power4.out',
          },
          '-=0.9'
        )
        .to(
          titleText1.lines,
          {
            y: '0%',
            duration: 1,
            ease: 'power4.out',
            stagger: 0.1,
          },
          '-=0.9'
        )
        .to(
          titleText2.lines,
          {
            y: '0%',
            duration: 1,
            ease: 'power4.out',
            stagger: 0.1,
          },
          '-=0.8'
        )
        .to(
          arrowIconRef.current,
          {
            scale: 1,
            duration: 0.75,
            ease: 'power4.out',
          },
          '-=0.9'
        );

      // Work items animations
      gsap.set(workItemsRef.current, {
        opacity: 0,
        scale: 0.75,
      });

      const rows = [];
      for (let i = 0; i < workItemsRef.current.length; i += 2) {
        rows.push(workItemsRef.current.slice(i, i + 2));
      }

      rows.forEach((rowItems) => {
        rowItems.forEach((item, itemIndex) => {
          if (item) {
            const fromLeft = itemIndex % 2 === 0;
            gsap.set(item, {
              x: fromLeft ? -1000 : 1000,
              rotation: fromLeft ? -50 : 50,
              transformOrigin: 'center center',
            });
          }
        });

        const trigger = ScrollTrigger.create({
          trigger: rowItems[0],
          start: 'top 75%',
          onEnter: () => {
            gsap.timeline().to(rowItems.filter(Boolean), {
              duration: 1,
              x: 0,
              rotation: 0,
              opacity: 1,
              scale: 1,
              ease: 'power4.out',
            });
          },
        });
        scrollTriggersRef.current.push(trigger);
      });
    });

    return () => {
      ctx.revert();
      scrollTriggersRef.current.forEach((trigger) => trigger.kill());
      scrollTriggersRef.current = [];
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#EDF1E8] text-black font-sans p-0">
      <style>{`
        .line-child {
          overflow: hidden;
          display: inline-block;
        }
      `}</style>
      
      {/* Header */}
      <section className="relative w-screen h-screen p-8 flex justify-center items-center text-center">
        <div className="flex flex-col justify-center items-center gap-4">
          <div
            ref={profileIconRef}
            className="relative w-[100px] h-[100px] rounded-2xl mb-4 outline outline-4 outline-indigo-500 border-4 border-white overflow-hidden"
          >
            <img
              src="/images/work-header/work-portrait.jpg"
              alt="Otis Valen portrait"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-indigo-500 to-purple-600">👤</div>';
              }}
            />
          </div>
          
          <p ref={headerContentRef} className="text-lg font-medium m-0 overflow-hidden leading-tight px-1">
            Feast your eyes, friend
          </p>
          
          <div className="work-header-title mb-24">
            <h1 
              ref={el => headerTitleRefs.current[0] = el}
              className="text-5xl md:text-6xl lg:text-8xl font-extrabold m-0 overflow-hidden leading-tight px-1"
            >
              I'm Kinda Proud Of
            </h1>
            <h1 
              ref={el => headerTitleRefs.current[1] = el}
              className="text-5xl md:text-6xl lg:text-8xl font-extrabold m-0 overflow-hidden leading-tight px-1"
            >
              Stuff I Made
            </h1>
          </div>

          <div
            ref={arrowIconRef}
            className="work-header-arrow-icon text-6xl font-light"
          >
            <h1 className="m-0">&#8595;</h1>
          </div>
        </div>

        <div className="work-footer absolute w-full bottom-0 p-8 flex justify-between items-end">
          <div className="work-footer-symbols hidden lg:block h-4">
            <img 
              src="/images/global/symbols.png" 
              alt="" 
              className="h-full"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.textContent = '✦ ✧ ✦';
                e.target.parentElement.classList.add('text-base', 'opacity-60');
              }}
            />
          </div>
          <div className="work-footer-scroll-down absolute left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0">
            <p className="text-sm m-0">Enter the Archive</p>
          </div>
          <div className="work-footer-tags">
            <p className="text-sm m-0">The Goods / 2025</p>
          </div>
        </div>
      </section>

      {/* Work Items */}
      <section className="work-items relative w-full min-h-full p-8 overflow-x-hidden flex flex-col gap-16 mb-32">
        {[0, 2, 4, 6, 8].map((startIdx) => (
          <div className="row flex flex-col lg:flex-row gap-8" key={startIdx}>
            {workItems.slice(startIdx, startIdx + 2).map((item, idx) => (
              <div
                key={item.id}
                className="work-item relative flex-1"
                ref={(el) => (workItemsRef.current[startIdx + idx] = el)}
              >
                <div className="work-item-img aspect-[5/3] rounded-2xl overflow-hidden mb-4">
                  <a href="/project" className="block w-full h-full">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = `<div class="w-full h-full bg-gradient-to-br from-blue-900 to-blue-500 flex items-center justify-center text-2xl font-semibold text-white">${item.title}</div>`;
                      }}
                    />
                  </a>
                </div>
                <div className="work-item-content flex flex-col gap-2">
                  <h3 className="text-2xl font-bold m-0">{item.title}</h3>
                  <p className="text-sm font-normal m-0 opacity-70">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
};

export default WorkPortfolio;