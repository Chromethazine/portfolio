import { useEffect, useState, useRef } from "react";
import "./WebsiteShowcase.css";

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  previewMedia: string;
  liveUrl?: string;
  tags: string[];
  status: "live" | "coming-soon";
};

function ShowcaseCard({ project }: { project: ShowcaseProject }) {
  return (
    <div className="showcase-card-slot">
      <div className="grid-line-hz" />
      <a
        href={project.liveUrl || undefined}
        target="_blank"
        rel="noreferrer"
        className={`showcase-card block ${
          project.status === "coming-soon" ? "is-disabled cursor-default" : "cursor-pointer"
        }`}
        onClick={(e) => {
          if (project.status === "coming-soon" || !project.liveUrl) {
            e.preventDefault();
          }
        }}
      >
        <div className="showcase-image-wrap">
          <img
            src={project.previewMedia}
            alt={project.title}
            className="showcase-image"
            loading="lazy"
            decoding="async"
          />
        </div>
      </a>
    </div>
  );
}

function LaneGroup({ projects, suffix }: { projects: ShowcaseProject[]; suffix: string }) {
  return (
    <div className="showcase-lane-group" aria-hidden={suffix !== "a"}>
      {projects.map((project) => (
        <ShowcaseCard key={`${project.id}-${suffix}`} project={project} />
      ))}
    </div>
  );
}

export const WebsiteShowcase = ({ projects }: { projects: ShowcaseProject[] }) => {
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMarqueeVisible, setIsMarqueeVisible] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMarqueeVisible(entry.isIntersecting);
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => {
      observer.unobserve(el);
    };
  }, []);

  // Split projects into 4 columns
  const chunkSize = Math.max(1, Math.ceil(projects.length / 4));
  const columns = Array.from({ length: 4 }, (_, colIndex) => {
    const start = colIndex * chunkSize;
    return projects.slice(start, start + chunkSize);
  });

  // Staggered durations and delays per lane for visual variety
  const laneDurations = [45, 52, 40, 58];
  const laneDelays = [0, -12, -6, -18];

  const isPaused = !isMarqueeVisible;

  return (
    <div className="showcase-wrap" ref={containerRef}>
      <div className="showcase-inner">
        <div className="showcase-3d-container">
          <div className="showcase-grid">
            {columns.map((columnProjects, colIndex) => (
              <div
                key={`col-${colIndex}`}
                className="showcase-column"
              >
                <div className="grid-line-vt" />
                <div
                  className={`showcase-lane ${isReducedMotion ? "showcase-lane--static" : ""} ${
                    isPaused ? "showcase-lane--paused" : ""
                  }`}
                  style={
                    isReducedMotion
                      ? {}
                      : {
                           animationDuration: `${laneDurations[colIndex]}s`,
                           animationDelay: `${laneDelays[colIndex]}s`,
                         }
                  }
                >
                  {/* 3 identical groups for seamless loop under 3D perspective */}
                  <LaneGroup projects={columnProjects} suffix="a" />
                  {!isReducedMotion && (
                    <>
                      <LaneGroup projects={columnProjects} suffix="b" />
                      <LaneGroup projects={columnProjects} suffix="c" />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

