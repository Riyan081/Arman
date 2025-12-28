import React from "react";
import Link from "next/link"; // 1. Added Link for navigation
import Transition from "@/components/Project/Transition/Transition";
import "./Project.css"; // Note: Ensure you are using module.css if preferred, but keeping this as you requested

import ParallaxImage from "@/components/Project/ParallaxImage";
import AnimatedCopy from "@/components/Project/AnimatedCopy/AnimatedCopy";
import { getProjectById, getNextProject, projects } from "@/lib/projectsData"; // 2. Added getNextProject
import ReactLenis from "lenis/react";

const page = async ({ params }: { params: Promise<{ id: number }> }) => {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);
  const project = getProjectById(id);
  
  // 3. Get the next project data
  const nextProject = getNextProject(id);

  if (!project) {
    return <div>Project not found</div>;
  }

  // 4. Logic for the numbering text (e.g., "02 - 10")
  const formatNum = (num: number) => (num < 10 ? `0${num}` : num);
  const nextProjectNumber = formatNum(nextProject.id);
  const totalProjects = formatNum(projects.length);

  return (
    <div className="page project">
      <section className="project-header">
        <AnimatedCopy
          delay={1}
          animateOnScroll={false}
          className="primary sm"
        >
          {project.projsdesc}
        </AnimatedCopy>
        <AnimatedCopy tag="h2" delay={1}>
          {project.title}
        </AnimatedCopy>
      </section>

      <section className="project-banner-img">
        <div className="project-banner-img-wrapper">
          <ParallaxImage src={project.bannerImage} alt="" />
        </div>
      </section>

      <section className="project-details">
        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Overview
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.overview}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Year
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.year}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Category
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.category}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Running Time
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.duration || "N/A"}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Directed by
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.team.director}
          </AnimatedCopy>
        </div>
      </section>

      <section className="project-images">
        <div className="project-images-container">
          {project.images.map((imgSrc, index) => (
            <div className="project-img" key={index}>
              <div className="project-img-wrapper">
                <ParallaxImage src={imgSrc} alt="" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="project-details">
        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Editor
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.team.editor}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Sound Design
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.team.soundDesign}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Art Director
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.team.artDirector}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Producer
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.team.producer}
          </AnimatedCopy>
        </div>

        <div className="details">
          <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
            Director
          </AnimatedCopy>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {project.team.director}
          </AnimatedCopy>
        </div>
      </section>

      {/* 5. Updated Next Project Section */}
      <section className="next-project">
        <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
          {/* Dynamic Numbering: e.g., "02 - 10" */}
          {nextProjectNumber} - {totalProjects}
        </AnimatedCopy>
        
        <AnimatedCopy tag="h3" animateOnScroll={true}>
          Next
        </AnimatedCopy>

        {/* Wrapped Image in Link */}
        <div className="next-project-img">
          <Link href={`/project/${nextProject.id}`} className="next-project-img-wrapper">
             {/* Using nextProject.bannerImage now */}
            <ParallaxImage src={nextProject.bannerImage} alt={nextProject.title} />
          </Link>
        </div>

        {/* Wrapped Title in Link */}
        <Link href={`/project/${nextProject.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {nextProject.title}
          </AnimatedCopy>
        </Link>
      </section>
    </div>
  );
};

export default Transition(page);