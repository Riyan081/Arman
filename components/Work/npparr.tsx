"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Transition from "@/components/Project/Transition/Transition";
import "./Project.css";

import ParallaxImage from "@/components/Project/ParallaxImage";
import AnimatedCopy from "@/components/Project/AnimatedCopy/AnimatedCopy";
import { getProjectById, getNextProject, projects, Project } from "@/lib/projectsData";

import ReactLenis from "lenis/react";

const page = () => {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [nextProject, setNextProject] = useState<Project | null>(null);
  const [projectId, setProjectId] = useState<number | null>(null);

  useEffect(() => {
    if (params?.id) {
      const id = parseInt(params.id as string);
      const foundProject = getProjectById(id);
      
      if (!foundProject) {
        router.push("/work");
        return;
      }
      
      setProjectId(id);
      setProject(foundProject);
      setNextProject(getNextProject(id));
    }
  }, [params, router]);

  if (!project) {
    return null;
  }

  return (
    <div className="page project">
      <section className="project-header">
        <AnimatedCopy
          delay={1}
          animateOnScroll={false}
          className="primary sm"
        >
          {project.subtitle}
        </AnimatedCopy>
        <AnimatedCopy tag="h2" delay={1}>
          {project.title}
        </AnimatedCopy>
      </section>

      <section className="project-banner-img">
        <div className="project-banner-img-wrapper">
          <ParallaxImage src={project.bannerImage} alt={project.title} />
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

        {project.duration && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Running Time
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.duration}
            </AnimatedCopy>
          </div>
        )}

        {project.team.director && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Directed by
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.director}
            </AnimatedCopy>
          </div>
        )}

        {project.team.designer && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Designer
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.designer}
            </AnimatedCopy>
          </div>
        )}
      </section>

      <section className="project-images">
        <div className="project-images-container">
          {project.images.map((image, index) => (
            <div className="project-img" key={index}>
              <div className="project-img-wrapper">
                <ParallaxImage src={image} alt={`${project.title} ${index + 1}`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="project-details">
        {project.team.editor && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Editor
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.editor}
            </AnimatedCopy>
          </div>
        )}

        {project.team.soundDesign && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Sound Design
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.soundDesign}
            </AnimatedCopy>
          </div>
        )}

        {project.team.artDirector && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Art Director
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.artDirector}
            </AnimatedCopy>
          </div>
        )}

        {project.team.producer && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Producer
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.producer}
            </AnimatedCopy>
          </div>
        )}

        {project.team.developer && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Developer
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.developer}
            </AnimatedCopy>
          </div>
        )}

        {project.team.photographer && (
          <div className="details">
            <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
              Photographer
            </AnimatedCopy>
            <AnimatedCopy tag="h4" animateOnScroll={true}>
              {project.team.photographer}
            </AnimatedCopy>
          </div>
        )}
      </section>

      <section className="next-project">
        <AnimatedCopy tag="p" animateOnScroll={true} className="primary sm">
          {String(projectId).padStart(2, '0')} - {String(projects.length).padStart(2, '0')}
        </AnimatedCopy>
        <AnimatedCopy tag="h3" animateOnScroll={true}>
          Next
        </AnimatedCopy>

        <a href={`/project/${nextProject?.id}`}>
          <div className="next-project-img">
            <div className="next-project-img-wrapper">
              <ParallaxImage src={nextProject?.bannerImage || ""} alt={nextProject?.title || ""} />
            </div>
          </div>

          <AnimatedCopy tag="h4" animateOnScroll={true}>
            {nextProject?.title}
          </AnimatedCopy>
        </a>
      </section>
    </div>
  );
};

export default Transition(page);