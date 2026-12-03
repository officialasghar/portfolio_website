"use client";

import Image from "next/image";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  GraduationCap,
  Laptop,
  Sparkles,
  Trophy,
} from "lucide-react";
import { useEffect, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import styles from "./AboutSection.module.css";

const resumePath = "/M_Asghar_Resume.pdf";
const resumeFilename = "Muhammad_Asghar_Resume.pdf";

type AboutSectionClientProps = {
  signatureFontClass: string;
};

async function downloadResume(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();

  try {
    const response = await fetch(resumePath);
    if (!response.ok) {
      throw new Error(`Resume download failed with status ${response.status}`);
    }

    const blobUrl = URL.createObjectURL(await response.blob());
    const downloadLink = document.createElement("a");
    downloadLink.href = blobUrl;
    downloadLink.download = resumeFilename;
    downloadLink.hidden = true;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch (error) {
    console.error("Could not fetch the resume; using the direct download link.", error);

    const fallbackLink = document.createElement("a");
    fallbackLink.href = resumePath;
    fallbackLink.download = resumeFilename;
    fallbackLink.hidden = true;
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    fallbackLink.remove();
  }
}

function PythonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#D2BC9E"
        d="M12.1 2.5c-4.9 0-5.8.8-5.8 5v2.7h8.2v1.2H5.4c-2.4 0-3.7 1.8-3.7 4.7 0 2.8 1.3 4.4 3.7 4.4h2.1v-3.1c0-1.8 1.4-3.2 3.2-3.2h5.1c1.7 0 3-1.4 3-3.1V7.4c0-3.5-2.1-4.9-6.7-4.9Zm-2.4 2.3a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
      />
      <path
        fill="#A0694A"
        d="M11.9 21.5c4.9 0 5.8-.8 5.8-5v-2.7H9.5v-1.2h9.1c2.4 0 3.7-1.8 3.7-4.7 0-2.8-1.3-4.4-3.7-4.4h-2.1v3.1c0 1.8-1.4 3.2-3.2 3.2H8.2c-1.7 0-3 1.4-3 3.1v3.7c0 3.5 2.1 4.9 6.7 4.9Zm2.4-2.3a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
      />
    </svg>
  );
}

function MotionBadge({
  className,
  delay,
  children,
  reduceMotion,
}: {
  className: string;
  delay: number;
  children: ReactNode;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      className={`${styles.badge} ${className}`}
      aria-hidden="true"
      animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
      transition={{
        duration: 4.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function AboutSectionClient({
  signatureFontClass,
}: AboutSectionClientProps) {
  const shouldReduceMotion = useReducedMotion() === true;
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });
  const experienceCount = useMotionValue(0);
  const cgpaCount = useMotionValue(0);
  const experienceDisplay = useTransform(
    experienceCount,
    (value) => `${Math.round(value)}+`,
  );
  const cgpaDisplay = useTransform(cgpaCount, (value) => value.toFixed(2));

  useEffect(() => {
    if (!statsInView) return;

    if (shouldReduceMotion) {
      experienceCount.set(1);
      cgpaCount.set(3.76);
      return;
    }

    const experienceAnimation = animate(experienceCount, 1, {
      duration: 1.1,
      ease: "easeOut",
    });
    const cgpaAnimation = animate(cgpaCount, 3.76, {
      duration: 1.2,
      ease: "easeOut",
    });

    return () => {
      experienceAnimation.stop();
      cgpaAnimation.stop();
    };
  }, [cgpaCount, experienceCount, shouldReduceMotion, statsInView]);

  const revealTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.65, ease: "easeOut" as const };

  return (
    <section className={`section about ${styles.aboutSection}`} id="about">
      <span className={`${styles.blob} ${styles.blobTop}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.blobBottom}`} aria-hidden="true" />
      <span className={styles.dotGrid} aria-hidden="true" />

      <motion.div
        className={styles.leftColumn}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={revealTransition}
      >
        <div className={styles.photoColumn}>
          <div className={`section-label ${styles.sectionLabel}`}>01 / ABOUT</div>
          <div className={styles.photoStage}>
            <svg
              className={styles.arc}
              viewBox="0 0 170 82"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 76C37 13 111-8 165 38"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <div className={styles.photoCard}>
              <Image
                className={styles.photo}
                src="/asghar-profile.png"
                alt="Portrait of Muhammad Asghar"
                fill
                sizes="(max-width: 760px) 90vw, 340px"
                priority
              />
            </div>

            <MotionBadge
              className={styles.aiBadge}
              delay={0}
              reduceMotion={shouldReduceMotion}
            >
              <Sparkles size={25} strokeWidth={1.7} />
            </MotionBadge>
            <MotionBadge
              className={styles.pythonBadge}
              delay={0.8}
              reduceMotion={shouldReduceMotion}
            >
              <PythonIcon />
            </MotionBadge>
            <MotionBadge
              className={styles.codeBadge}
              delay={1.6}
              reduceMotion={shouldReduceMotion}
            >
              <Code2 size={25} strokeWidth={1.7} />
            </MotionBadge>
          </div>
        </div>

        <div className={`${styles.signature} ${signatureFontClass}`}>
          <span>Muhammad Asghar</span>
          <svg viewBox="0 0 190 22" fill="none" aria-hidden="true">
            <path
              d="M5 14C48 4 114 4 184 13"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </motion.div>

      <motion.div
        className={styles.rightColumn}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.65, delay: 0.12, ease: "easeOut" }
        }
      >
        <h2 className={styles.heading}>
          I&apos;m <em>Muhammad Asghar</em>
        </h2>
        <p className={styles.subheading}>
          An <strong>AI Engineer</strong> focused on turning language models into
          reliable, production-ready applications.
        </p>
        <p className={styles.description}>
          With over a year of hands-on experience, I work across real-time voice
          pipelines, RAG systems, tool-calling agents, FastAPI backends, and
          React/Next.js frontends.
        </p>
        <p className={styles.education}>
          I hold a BS in Software Engineering with a 3.76/4.00 CGPA.
        </p>

        <div className={styles.actions}>
          <a
            className={styles.primaryButton}
            href={resumePath}
            download={resumeFilename}
            aria-label="Download Muhammad Asghar's resume"
            onClick={downloadResume}
          >
            Download Resume <ArrowDownToLine size={17} aria-hidden="true" />
          </a>
          <a
            className={styles.secondaryButton}
            href="https://www.linkedin.com/in/asghar-asad-37ba5b252/"
            target="_blank"
            rel="noreferrer"
            aria-label="Connect with Muhammad Asghar on LinkedIn"
          >
            Let&apos;s Connect <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.statsCard} ref={statsRef}>
          <div className={styles.stat}>
            <Trophy className={styles.statIcon} size={25} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <motion.span className={styles.statValue}>
                {experienceDisplay}
              </motion.span>
              <span className={styles.statLabel}>YEAR EXPERIENCE</span>
            </div>
          </div>
          <div className={styles.stat}>
            <GraduationCap className={styles.statIcon} size={27} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <motion.span className={styles.statValue}>
                {cgpaDisplay}
              </motion.span>
              <span className={styles.statLabel}>CGPA / 4.0</span>
            </div>
          </div>
          <div className={styles.stat}>
            <Laptop className={styles.statIcon} size={25} strokeWidth={1.7} aria-hidden="true" />
            <div>
              <span className={styles.statValue}>BS</span>
              <span className={styles.statLabel}>SOFTWARE ENGINEERING</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
