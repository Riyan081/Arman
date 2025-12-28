"use client";
import { useEffect, useRef } from 'react';

const Footer = () => {
  const footerRef = useRef<HTMLDivElement | null>(null);
  const explosionContainerRef = useRef<HTMLDivElement | null>(null);
  const hasExplodedRef = useRef<boolean>(false);
  const animationIdRef = useRef<number | null>(null);

  const config = {
    gravity: 0.25,
    friction: 0.99,
    imageSize: 150,
    horizontalForce: 20,
    verticalForce: 15,
    rotationSpeed: 10,
    resetDelay: 500,
  };

  const imagePaths = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1557672199-6ba3d8e6e8c2?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1557672184-c16e9e3a7c8e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1557672184-5e0e6b3e4e4e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1557672184-5a1a5a5a5a5a?w=400&h=400&fit=crop'
  ];

  class Particle {
    element: HTMLImageElement;
    x: number;
    y: number;
    vx: number;
    vy: number;
    rotation: number;
    rotationSpeed: number;

    constructor(element: HTMLImageElement) {
      this.element = element;
      this.x = 0;
      this.y = 0;
      this.vx = (Math.random() - 0.5) * config.horizontalForce;
      this.vy = -config.verticalForce - Math.random() * 10;
      this.rotation = 0;
      this.rotationSpeed = (Math.random() - 0.5) * config.rotationSpeed;
    }

    update() {
      this.vy += config.gravity;
      this.vx *= config.friction;
      this.vy *= config.friction;
      this.rotationSpeed *= config.friction;

      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;

      this.element.style.transform = `translate(${this.x}px, ${this.y}px) rotate(${this.rotation}deg)`;
    }
  }

  const createParticles = (): void => {
    const container = explosionContainerRef.current;
    if (!container) return;

    container.innerHTML = '';

    imagePaths.forEach((path) => {
      const particle = document.createElement('img') as HTMLImageElement;
      particle.src = path;
      particle.classList.add('explosion-particle-img');
      particle.style.width = `${config.imageSize}px`;
      container.appendChild(particle);
    });
  };

  const explode = () => {
    if (hasExplodedRef.current) return;
    hasExplodedRef.current = true;

    createParticles();

    const container = explosionContainerRef.current;
    if (!container) return;

    const particleElements = container.querySelectorAll('.explosion-particle-img') as NodeListOf<HTMLImageElement>;
    const particles = Array.from(particleElements).map((element) => new Particle(element));

    const animate = () => {
      particles.forEach((particle) => particle.update());
      animationIdRef.current = requestAnimationFrame(animate);

      if (
        particles.every(
          (particle) => particle.y > container.offsetHeight / 2
        )
      ) {
        if (animationIdRef.current !== null) {
          cancelAnimationFrame(animationIdRef.current);
          animationIdRef.current = null;
        }
      }
    };

    animate();
  };

  const checkFooterPosition = () => {
    const footer = footerRef.current;
    if (!footer) return;

    const footerRect = footer.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    if (footerRect.top > viewportHeight + 100) {
      hasExplodedRef.current = false;
    }

    if (!hasExplodedRef.current && footerRect.top <= viewportHeight + 250) {
      explode();
    }
  };

  useEffect(() => {
    createParticles();
    window.setTimeout(checkFooterPosition, 500);

    let checkTimeout: number | undefined;
    const handleScroll = () => {
      clearTimeout(checkTimeout);
      checkTimeout = window.setTimeout(checkFooterPosition, 5);
    };

    const handleResize = () => {
      hasExplodedRef.current = false;
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, []);

  return (
    <>
      <style>{`
        footer {
          position: relative;
          width: 100vw;
          height: 85svh;
          color: #edf1e8;
          padding: 2em;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          overflow: hidden;
        }

        footer .footer-container {
          position: relative;
          width: 100%;
          height: 100%;
          background-color: #141414;
          padding: 2em;
          border-radius: 2em;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        footer .footer-header {
          position: relative;
          text-align: center;
        }

        footer .footer-header h1 {
          font-size: 5rem;
          text-transform: uppercase;
          font-weight: 900;
          font-style: italic;
          line-height: 0.95;
        }

        footer .footer-row {
          display: flex;
          gap: 2em;
          margin-bottom: 8em;
        }

        footer .footer-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1em;
        }

        footer .footer-col p {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          font-size: 1.25rem;
          font-weight: 600;
          line-height: 1.125;
        }

        footer .footer-col a,
        footer .copyright-info a {
          color: #edf1e8;
          text-decoration: none;
        }

        footer .footer-col a:hover,
        footer .copyright-info a:hover {
          text-decoration: underline;
        }

        footer .footer-col p:not(:first-child) {
          opacity: 0.35;
        }

        footer .copyright-info {
          position: relative;
          width: 100%;
          display: flex;
          justify-content: center;
          gap: 2em;
        }

        footer .copyright-info p {
          text-transform: uppercase;
          font-family: monospace;
          font-size: 0.875rem;
          font-weight: 500;
          line-height: 1.125;
          margin: 0;
        }

        footer .footer-symbols {
          position: absolute;
          left: 0;
          width: 100%;
          padding: 2em;
          display: flex;
          justify-content: space-between;
        }

        footer .footer-symbols img {
          width: auto;
          height: 1rem;
        }

        footer .footer-symbols-1 {
          top: 0;
        }

        footer .footer-symbols-2 {
          bottom: 0;
        }

        footer .explosion-container {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 200%;
          pointer-events: none;
          overflow: hidden;
        }

        footer .explosion-particle-img {
          position: absolute;
          bottom: -200px;
          left: 50%;
          width: 150px;
          border-radius: 1rem;
          height: auto;
          object-fit: cover;
          transform: translateX(-50%);
          will-change: transform;
        }

        @media (max-width: 1000px) {
          footer {
            height: 100svh;
          }

          footer .footer-header h1 {
            font-size: 2.5rem;
          }

          footer .copyright-info {
            flex-direction: column;
            text-align: center;
            gap: 0.5em;
          }

          footer .copyright-info p:nth-child(2) {
            display: none;
          }

          footer .footer-row {
            flex-direction: column;
            margin-bottom: 2em;
          }

          footer .footer-row .footer-col:nth-child(2),
          footer .footer-row .footer-col:nth-child(4) {
            display: none;
          }

          footer .explosion-container {
            display: none;
          }
        }
      `}</style>

      <footer ref={footerRef}>
        <div className="footer-container">
          <div className="footer-symbols footer-symbols-1">
            <img src="https://via.placeholder.com/50x16/9bc1bc/9bc1bc" alt="" />
            <img src="https://via.placeholder.com/50x16/9bc1bc/9bc1bc" alt="" />
          </div>
          <div className="footer-symbols footer-symbols-2">
            <img src="https://via.placeholder.com/50x16/9bc1bc/9bc1bc" alt="" />
            <img src="https://via.placeholder.com/50x16/9bc1bc/9bc1bc" alt="" />
          </div>
          <div className="footer-header">
            <h1>Otis Valen</h1>
          </div>
          <div className="footer-row">
            <div className="footer-col">
              <p>Quick Jumps</p>
              <p><a href="/work">Portfolio</a></p>
              <p><a href="/about">About</a></p>
              <p><a href="/contact">Contact</a></p>
            </div>
            <div className="footer-col">
              <p>Side Streets</p>
              <p>Roll the Showreel</p>
              <p>Weird Shop</p>
              <p>Buy Me a Coffee</p>
            </div>
            <div className="footer-col">
              <p>Social Signals</p>
              <p>
                <a href="https://www.youtube.com/@codegrid" target="_blank" rel="noopener noreferrer">
                  YouTube
                </a>
              </p>
              <p>
                <a href="https://codegrid.gumroad.com/l/codegridpro" target="_blank" rel="noopener noreferrer">
                  Membership
                </a>
              </p>
              <p>
                <a href="https://www.instagram.com/codegridweb/" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </p>
            </div>
            <div className="footer-col">
              <p>Alt Dimensions</p>
              <p>Logo Dump</p>
              <p>Freelance Top 100</p>
            </div>
          </div>
          <div className="copyright-info">
            <p className="mn">MWT - MAY 2025</p>
            <p className="mn">//</p>
            <p className="mn">
              Built by{' '}
              <a href="https://www.youtube.com/@codegrid" target="_blank" rel="noopener noreferrer">
                Codegrid
              </a>
            </p>
          </div>
          <div className="explosion-container" ref={explosionContainerRef}></div>
        </div>
      </footer>
    </>
  );
};

export default Footer;