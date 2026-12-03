"use client";

import type { MouseEvent, Ref } from "react";
import type { Project } from "./projects";

type ProjectCardProps = {
  project: Project;
  onSelect: (project: Project, trigger: HTMLButtonElement) => void;
  buttonRef?: Ref<HTMLButtonElement>;
};

export default function ProjectCard({
  project,
  onSelect,
  buttonRef,
}: ProjectCardProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onSelect(project, event.currentTarget);
  };

  return (
    <button
      ref={buttonRef}
      className="project-card"
      type="button"
      aria-label={`Open details for ${project.title}`}
      onClick={handleClick}
    >
      <span className="project-top">
        <span>{project.number}</span>
        <span className="project-card-arrow" aria-hidden="true">↗</span>
      </span>
      <span className="project-category">{project.category}</span>
      <span className="project-card-title">{project.title}</span>
      <span className="project-card-description">{project.overview}</span>
      <span className="project-stack" aria-label="Technology tags">
        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </span>
    </button>
  );
}
