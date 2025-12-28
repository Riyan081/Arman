import React from "react";
import Transition from "@/components/Project/Transition/Transition";
import "./Project.css";

import ParallaxImage from "@/components/Project/ParallaxImage";
import AnimatedCopy from "@/components/Project/AnimatedCopy/AnimatedCopy";
import { getProjectById,projects } from "@/lib/projectsData";
import ReactLenis from "lenis/react";
import { param } from "framer-motion/client";



const page = async({params}:{params: {id: number}}) => {
    const id = params.id;
    const project = getProjectById(id);

    if (!project) {
        return <div>Project not found</div>;
    }


    
  return (
    
      <div className="page project">
        <section className="project-header">
          <AnimatedCopy
            delay={1}
            animateOnScroll={false}
            className="primary sm"
          >
            Short film on self-discovery
          </AnimatedCopy>
          <AnimatedCopy tag="h2" delay={1}>
            Fragments of Light
          </AnimatedCopy>
        </section>

        <section className="project-banner-img">
          <div className="project-banner-img-wrapper">
            <ParallaxImage src="/images/hero/img10.jpg" alt="" />
          </div>
        </section>

        <section className="project-details">
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Overview
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              A visual meditation on identity, *Fragments of Light* explores the
              quiet journey of self-discovery through minimalism, mood, and
              motion.
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Year
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              2024
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Category
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Short Film
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Running Time
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              6:30
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Directed by
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Nico Palmer
            </AnimatedCopy>
          </div>
        </section>

        <section className="project-images">
          <div className="project-images-container">
            <div className="project-img">
              <div className="project-img-wrapper">
               <ParallaxImage src="/images/work-items/work-item-2.jpg" alt="" />
              </div>
            </div>

            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/images/global/s2.png" alt="" />
              </div>
            </div>

            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/images/project/client-portrait.jpg" alt="" />
              </div>
            </div>

            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/images/work-items/work-item-1.jpg" alt="" />
              </div>
            </div>

            <div className="project-img">
              <div className="project-img-wrapper">
                <ParallaxImage src="/images/work-items/work-item-2.jpg" alt="" />
              </div>
            </div>
          </div>
        </section>

        <section className="project-details">
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Editor
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Nico Palmer
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Sound Design
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Elena Brooks
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Art Director
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Milo Vance
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Producer
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Asha Lennox
            </AnimatedCopy>
          </div>

          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Director
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              Nico Palmer
            </AnimatedCopy>
          </div>
        </section>

        <section className="next-project">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            02 - 05
          </AnimatedCopy>
          <AnimatedCopy tag="h3" animateOnScroll={true}>
            Next
          </AnimatedCopy>

          <div className="next-project-img">
            <div className="next-project-img-wrapper">
              <ParallaxImage src="/images/hero/img2.jpg" alt="" />
            </div>
          </div>

          <AnimatedCopy tag="h4" animateOnScroll={true}>
            Market Pulse
          </AnimatedCopy>
        </section>
      </div>
   
  );
};

export default Transition(page);
