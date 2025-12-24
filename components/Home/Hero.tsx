import React from "react";

const Hero: React.FC = () => {
  return (
    <>
      <section className="hero bg-[#EDF1E8]">
        <div className="hero-header-wrapper">
          <div className="hero-header hero-header-1">
            <h1 >Otis</h1>
          </div>
          <div className="hero-header hero-header-2">
            <h1>Valen</h1>
          </div>
        </div>
        <div className="hero-footer">
          <div className="hero-footer-symbols">
            <img src="/images/global/symbols.png" alt="" />
          </div>
          <div className="hero-footer-scroll-down">
            <p className="mn">Pixels by Otis / 2025</p>
          </div>
          <div className="hero-footer-tags">
            <p className="mn">Portfolio Mode: ON</p>
          </div>
        </div>
      </section>

      {/* hero image holder (keeps identical markup to your original) */}
      <section className="hero-img-holder">
        <div className="hero-img">
          <img src="/images/hero/img1.jpg" alt="" />
        </div>
      </section>
    </>
  );
};

export default Hero;