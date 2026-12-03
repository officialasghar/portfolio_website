"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent, RefObject } from "react";
import type { Project } from "./projects";

type ProjectModalProps = {
  project: Project;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
  triggerRef,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const focusReturnElement = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const visibleElements = Array.from(focusableElements ?? []).filter(
        (element) => element.getClientRects().length > 0,
      );

      if (visibleElements.length === 0) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const firstElement = visibleElements[0];
      const lastElement = visibleElements[visibleElements.length - 1];

      if (event.shiftKey && (
        document.activeElement === firstElement
        || !dialogRef.current?.contains(document.activeElement)
      )) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (
        document.activeElement === lastElement
        || !dialogRef.current?.contains(document.activeElement)
      )) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      if (focusReturnElement?.isConnected) {
        focusReturnElement.focus();
      }
    };
  }, [onClose, triggerRef]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className="project-modal-backdrop"
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-modal-title-${project.number}`}
        tabIndex={-1}
      >
        <header className="project-modal-header">
          <div className="project-modal-heading">
            <div className="project-modal-label">
              <span>{project.number}</span>
              <span>{project.category}</span>
            </div>
            <h2 id={`project-modal-title-${project.number}`}>{project.title}</h2>
          </div>
          <button
            ref={closeButtonRef}
            className="project-modal-close"
            type="button"
            aria-label="Close project details"
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="project-modal-content">
          <section aria-labelledby={`project-overview-${project.number}`}>
            <h3 id={`project-overview-${project.number}`}>Overview</h3>
            <p>{project.overview}</p>
          </section>

          <section aria-labelledby={`project-steps-${project.number}`}>
            <h3 id={`project-steps-${project.number}`}>How it works</h3>
            <ol className="project-modal-steps">
              {project.steps.map((step, index) => (
                <li key={step}>
                  <span className="project-modal-step-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby={`project-features-${project.number}`}>
            <h3 id={`project-features-${project.number}`}>Key features</h3>
            <ul className="project-modal-features">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>

          <section aria-labelledby={`project-stack-${project.number}`}>
            <h3 id={`project-stack-${project.number}`}>Tech stack</h3>
            <div className="project-modal-tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </section>

          <section aria-labelledby={`project-role-${project.number}`}>
            <h3 id={`project-role-${project.number}`}>My role</h3>
            <p>{project.role}</p>
          </section>
        </div>

        <nav className="project-modal-navigation" aria-label="Project navigation">
          <button type="button" onClick={() => onNavigate(-1)}>
            <span aria-hidden="true">←</span> Previous project
          </button>
          <button type="button" onClick={() => onNavigate(1)}>
            Next project <span aria-hidden="true">→</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
