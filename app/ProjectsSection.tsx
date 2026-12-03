"use client";

import { useCallback, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects, type Project } from "./projects";

export default function ProjectsSection() {
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleSelect = useCallback((project: Project, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setActiveProjectIndex(projects.findIndex((item) => item.number === project.number));
  }, []);

  const handleClose = useCallback(() => {
    setActiveProjectIndex(null);
  }, []);

  const activeProject =
    activeProjectIndex === null ? null : projects[activeProjectIndex];

  const handleNavigate = (direction: -1 | 1) => {
    setActiveProjectIndex((currentIndex) => {
      if (currentIndex === null) return currentIndex;
      return (currentIndex + direction + projects.length) % projects.length;
    });
  };

  return (
    <section className="section projects" id="projects">
      <div className="projects-heading">
        <div>
          <div className="section-label">04 / SELECTED WORK</div>
          <h2>Ideas built into <em>products.</em></h2>
        </div>
        <p>Selected AI systems and experiments spanning agents, retrieval, automation, and voice.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.number}
            project={project}
            onSelect={handleSelect}
          />
        ))}
      </div>
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={handleClose}
          onNavigate={handleNavigate}
          triggerRef={triggerRef}
        />
      )}
    </section>
  );
}
