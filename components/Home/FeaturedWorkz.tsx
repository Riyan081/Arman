"use client";
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const FeaturedWorkz = () => {
  const sectionRef = useRef(null);
  const featuredTitlesRef = useRef(null);
  const imagesContainerRef = useRef<HTMLDivElement | null>(null);
  const indicatorContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerInstanceRef = useRef<gsap.plugins.ScrollTrigger | null>(null);

  const workItems = [
    { id: 1, title: 'Work Playground', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop' },
    { id: 2, title: 'Cosmic Deli', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop' },
    { id: 3, title: 'Skull Pop 7', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=400&fit=crop' },
    { id: 4, title: 'Red Dot Mission', image: 'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=400&h=400&fit=crop' },
    { id: 5, title: 'Sweetbones', image: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=400&fit=crop' },
    { id: 6, title: 'Project Six', image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop' },
    { id: 7, title: 'Project Seven', image: 'https://images.unsplash.com/photo-1557672199-6ba3d8e6e8c2?w=400&h=400&fit=crop' },
    { id: 8, title: 'Project Eight', image: 'https://images.unsplash.com/photo-1557672184-c16e9e3a7c8e?w=400&h=400&fit=crop' },
    { id: 9, title: 'Project Nine', image: 'https://images.unsplash.com/photo-1557672184-5e0e6b3e4e4e?w=400&h=400&fit=crop' },
    { id: 10, title: 'Project Ten', image: 'https://images.unsplash.com/photo-1557672184-5a1a5a5a5a5a?w=400&h=400&fit=crop' }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const initAnimations = () => {
      if (window.innerWidth <= 1000) {
        if (scrollTriggerInstanceRef.current) {
          scrollTriggerInstanceRef.current.kill();
          scrollTriggerInstanceRef.current = null;
        }
        return;
      }

      if (scrollTriggerInstanceRef.current) {
        scrollTriggerInstanceRef.current.kill();
      }

      const indicatorContainer = indicatorContainerRef.current;
      if (!indicatorContainer) return;

      indicatorContainer.innerHTML = '';

      // Create indicators
      for (let section = 1; section <= 5; section++) {
        const sectionNumber = document.createElement('p');
        sectionNumber.className = 'mn';
        sectionNumber.textContent = `0${section}`;
        indicatorContainer.appendChild(sectionNumber);

        for (let i = 0; i < 10; i++) {
          const indicator = document.createElement('div');
          indicator.className = 'indicator';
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

      const featuredTitles = featuredTitlesRef.current;
      const moveDistance = window.innerWidth * 4;

      const imagesContainer = imagesContainerRef.current;
      if (!imagesContainer) return;

      imagesContainer.innerHTML = '';

      // Create image cards
      for (let i = 1; i <= 10; i++) {
        const featuredImgCard = document.createElement('div');
        featuredImgCard.className = `featured-img-card featured-img-card-${i}`;

        const img = document.createElement('img');
        img.src = workItems[i - 1].image;
        img.alt = `featured work image ${i}`;
        featuredImgCard.appendChild(img);

        const position = featuredCardPos[i - 1];

        gsap.set(featuredImgCard, {
          x: position.x,
          y: position.y,
        });

        imagesContainer.appendChild(featuredImgCard);
      }

      const featuredImgCards = imagesContainer.querySelectorAll<HTMLDivElement>('.featured-img-card');
      featuredImgCards.forEach((featuredImgCard: HTMLDivElement) => {
        gsap.set(featuredImgCard, {
          z: -1500,
          scale: 0,
        });
      });

      scrollTriggerInstanceRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${window.innerHeight * 5}px`,
        pin: true,
        scrub: 1,
        onUpdate: (self) => {
          const xPosition = -moveDistance * self.progress;
          gsap.set(featuredTitles, {
            x: xPosition,
          });

          featuredImgCards.forEach((featuredImgCard, index) => {
            const staggerOffset = index * 0.075;
            const scaledProgress = (self.progress - staggerOffset) * 2;
            const individualProgress = Math.max(0, Math.min(1, scaledProgress));
            const newZ = -1500 + (1500 + 1500) * individualProgress;
            const scaleProgress = Math.min(1, individualProgress * 10);
            const scale = Math.max(0, Math.min(1, scaleProgress));

            gsap.set(featuredImgCard, {
              z: newZ,
              scale: scale,
            });
          });

          const indicators = indicatorContainer.querySelectorAll('.indicator');
          const totalIndicators = indicators.length;
          const progressPerIndicator = 1 / totalIndicators;

          indicators.forEach((indicator: Element, index: number) => {
            const indicatorStart = index * progressPerIndicator;
            const indicatorOpacity = self.progress > indicatorStart ? 1 : 0.2;

            gsap.to(indicator, {
              opacity: indicatorOpacity,
              duration: 0.3,
            });
          });
        },
      });
    };

    initAnimations();

    const handleResize = () => {
      initAnimations();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (scrollTriggerInstanceRef.current) {
        scrollTriggerInstanceRef.current.kill();
      }
    };
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f0' }}>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
            sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .featured-work {
          position: relative;
          width: 100vw;
          height: 100svh;
          overflow: hidden;
        }

        .featured-work .featured-titles {
          position: relative;
          width: 500vw;
          height: 100vh;
          display: flex;
          will-change: transform;
        }

        .featured-work .featured-title-wrapper {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .featured-title-img {
          position: relative;
          top: 0px;
          width: calc(100% - 4em);
          height: 150px;
          border: 0.2em solid #1a1a1a;
          border-radius: 1em;
          overflow: hidden;
          display: none;
        }

        .featured-title-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .featured-work .featured-title-wrapper h1 {
          text-align: center;
          transform: translateY(-0.5em);
          font-size: 8vw;
          font-weight: 700;
          font-style: italic;
          line-height: 1;
        }

        .featured-work .featured-images {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200vw;
          height: 200vh;
          transform-style: preserve-3d;
          perspective: 500px;
        }

        .featured-work .featured-img-card {
          position: absolute;
          width: 300px;
          height: 300px;
          border-radius: 2em;
          overflow: hidden;
          border: 0.3em solid #1a1a1a;
        }

        .featured-work .featured-img-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .featured-work .featured-work-indicator {
          position: absolute;
          top: 50%;
          right: 2em;
          transform: translate(0%, -50%);
          width: 2rem;
          height: max-content;
          padding: 1.25rem 0.65rem;
          background-color: #1a1a1a;
          color: #f5f5f0;
          border-radius: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 0.35rem;
          z-index: 10;
        }

        .featured-work .featured-work-indicator .mn {
          font-size: 0.75rem;
          font-weight: 700;
          margin: 0;
        }

        .featured-work .featured-work-indicator .indicator {
          width: 100%;
          height: 1.5px;
          background-color: #f5f5f0;
          opacity: 0.2;
        }

        .featured-work .featured-work-footer {
          position: absolute;
          bottom: 0;
          width: 100%;
          padding: 2em;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 2;
        }

        .featured-work .featured-work-footer .mn {
          font-size: 0.875rem;
          font-weight: 500;
          margin: 0;
        }

        .featured-work .featured-work-footer a {
          color: inherit;
          text-decoration: none;
        }

        .featured-work .featured-work-footer a:hover {
          text-decoration: underline;
        }

        @media (max-width: 1000px) {
          .featured-work {
            padding: 4em 0;
          }

          .featured-work,
          .featured-work .featured-titles {
            height: max-content;
          }

          .featured-work .featured-title-wrapper {
            gap: 1em;
          }

          .featured-work .featured-title-wrapper:nth-child(1) {
            margin-bottom: 2em;
          }

          .featured-work .featured-title-wrapper h1 {
            transform: translateY(0);
            width: 75%;
            font-size: 12vw;
          }

          .featured-work .featured-work-footer {
            position: relative;
            margin-top: 4em;
            justify-content: center;
          }

          .featured-work .featured-work-footer p:nth-child(1),
          .featured-work .featured-work-footer p:nth-child(2) {
            display: none;
          }

          .featured-work .featured-work-indicator {
            display: none;
          }

          .featured-work .featured-images {
            display: none;
          }

          .featured-title-img {
            display: block;
          }

          .featured-work .featured-titles {
            width: 100vw;
            flex-direction: column;
            gap: 2em;
          }
        }
      `}</style>

      <section className="featured-work" ref={sectionRef}>
        <div className="featured-images" ref={imagesContainerRef}></div>
        <div className="featured-titles" ref={featuredTitlesRef}>
          {workItems.slice(0, 5).map((item, index) => (
            <div className="featured-title-wrapper" key={item.id}>
              {index > 0 && (
                <div className="featured-title-img">
                  <img src={item.image} alt="" />
                </div>
              )}
              <h1 className="featured-title">{item.title}</h1>
            </div>
          ))}
        </div>
        <div className="featured-work-indicator" ref={indicatorContainerRef}></div>
        <div className="featured-work-footer">
          <p className="mn">Visual Vault [ 10 ]</p>
          <p className="mn">///////////////////</p>
          <p className="mn">
            <a href="/work">Browse Full Bizarre</a>
          </p>
        </div>
      </section>
    </div>
  );
};

export default FeaturedWorkz;