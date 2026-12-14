import React, { useState, useMemo } from "react";
import { PROJECTS } from "../data/portfolio";

export function Channel03Work({ onTuneChannel }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedShots, setExpandedShots] = useState({});
  const filters = ["All", "Award", "Web", "Mobile"];

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.tags.includes(activeFilter));
  }, [activeFilter]);

  const toggleScreenshots = (idx) => {
    setExpandedShots((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const renderThumbnail = (project) => {
    if (project.idx === "001") {
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect width="64" height="64" fill="url(#gradAmber)" />
          <rect x="8" y="8" width="48" height="48" stroke="#F2A93B" strokeWidth="1.5" />
          <path d="M18 32 H46 M32 18 V46" stroke="#0A0911" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="14" stroke="#F2A93B" strokeWidth="2" fill="#0A0911" />
          <text x="32" y="36" fill="#F2A93B" fontSize="12" fontWeight="bold" fontFamily="'Fraunces', serif" textAnchor="middle">1</text>
          <defs>
            <linearGradient id="gradAmber" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F2A93B" stopOpacity="0.2" />
              <stop offset="1" stopColor="#0A0911" />
            </linearGradient>
          </defs>
        </svg>
      );
    }
    if (project.idx === "002") {
      // Custom 64x64 SVG thumbnail: Pickleball paddle + ball (Ground Zero)
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect width="64" height="64" fill="#110F1C" />
          <rect x="6" y="6" width="52" height="52" stroke="#6FE3C4" strokeOpacity="0.35" strokeWidth="1" />
          <rect x="20" y="13" width="20" height="24" rx="8" stroke="#6FE3C4" strokeWidth="2" fill="#0A0911" />
          <line x1="30" y1="37" x2="30" y2="50" stroke="#F2A93B" strokeWidth="3" />
          <circle cx="44" cy="22" r="5" fill="#F2A93B" />
          <circle cx="43" cy="21" r="1" fill="#0A0911" />
          <circle cx="46" cy="23" r="1" fill="#0A0911" />
        </svg>
      );
    }
    if (project.idx === "003") {
      return (
        <img
          src="/images/logo_pickle_legends.webp"
          width={128}
          height={229}
          alt="Pickle Legends logo"
          className="work-thumb-img thumb-pickle"
          loading="lazy"
        />
      );
    }
    if (project.idx === "004") {
      // Custom 64x64 SVG thumbnail: Barbell (Lifting Zone Obrero)
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect width="64" height="64" fill="#110F1C" />
          <rect x="6" y="6" width="52" height="52" stroke="#F2A93B" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="12" y1="32" x2="52" y2="32" stroke="#EEE8DD" strokeWidth="2.5" />
          <rect x="14" y="21" width="5" height="22" fill="#F2A93B" />
          <rect x="20" y="24" width="3" height="16" fill="#6FE3C4" />
          <rect x="45" y="21" width="5" height="22" fill="#F2A93B" />
          <rect x="41" y="24" width="3" height="16" fill="#6FE3C4" />
        </svg>
      );
    }
    if (project.idx === "005") {
      // Custom 64x64 SVG thumbnail: Dumbbell (Karlsthetics Fitness)
      return (
        <svg viewBox="0 0 64 64" width="64" height="64" fill="none" aria-hidden="true">
          <rect width="64" height="64" fill="#110F1C" />
          <rect x="6" y="6" width="52" height="52" stroke="#B98CFF" strokeOpacity="0.4" strokeWidth="1" />
          <line x1="20" y1="32" x2="44" y2="32" stroke="#B98CFF" strokeWidth="3" />
          <rect x="13" y="22" width="7" height="20" stroke="#B98CFF" strokeWidth="2" fill="#0A0911" />
          <rect x="44" y="22" width="7" height="20" stroke="#B98CFF" strokeWidth="2" fill="#0A0911" />
          <path d="M26 20 L32 14 L38 20" stroke="#6FE3C4" strokeWidth="1.5" />
        </svg>
      );
    }
    if (project.idx === "006") {
      return (
        <img
          src="/images/logo_kittys_finds.webp"
          width={128}
          height={128}
          alt="Kitty's Finds logo"
          className="work-thumb-img"
          loading="lazy"
        />
      );
    }
    return (
      <img
        src="/images/logo_eca.webp"
        width={128}
        height={125}
        alt="ECA logo"
        className="work-thumb-img"
        loading="lazy"
      />
    );
  };

  return (
    <section className="channel-panel" id="panel-03" role="tabpanel" aria-labelledby="tab-3">
      <span className="mono-kicker kicker-amber">03 / WORK</span>

      <div className="work-header-wrap">
        <h2 className="section-headline">Selected builds ({filteredProjects.length}).</h2>
      </div>

      <div className="filter-chips-row" role="group" aria-label="Filter builds by tag">
        {filters.map((filter) => {
          const count = filter === "All"
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.tags.includes(filter)).length;
          return (
            <button
              key={filter}
              className={`filter-chip ${activeFilter === filter ? "active" : ""}`}
              onClick={() => setActiveFilter(filter)}
              type="button"
              aria-pressed={activeFilter === filter}
            >
              {filter} ({count})
            </button>
          );
        })}
      </div>

      <div className="work-rows-list">
        {filteredProjects.length === 0 ? (
          <div className="work-empty-state">
            Nothing filed under that tag yet.
          </div>
        ) : (
          filteredProjects.map((proj) => {
            const isExpanded = !!expandedShots[proj.idx];
            const hasShots = proj.screenshots && proj.screenshots.length > 0;
            const rowHref = proj.isChampionJump ? "#thesis" : (proj.link || "#work");
            const isExternal = !proj.isChampionJump && !!proj.link;
            return (
              <div key={proj.idx} className="work-row-card">
                <a
                  href={rowHref}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="work-row"
                  onClick={(e) => {
                    if (proj.isChampionJump) {
                      e.preventDefault();
                      onTuneChannel(1);
                    }
                  }}
                  aria-label={`${proj.title}. ${proj.desc}`}
                >
                  <div className="work-idx">{proj.idx}</div>
                  <div className="work-thumb-container">
                    {renderThumbnail(proj)}
                  </div>
                  <div className="work-main-info">
                    <div className="work-title-row">
                      <span className="work-title">{proj.title}</span>
                      <div className="work-tag-pills">
                        {proj.tags.map((t) => (
                          <span
                            key={t}
                            className={`work-pill ${t === "Award" ? "pill-award" : ""}`}
                          >
                            {t}
                          </span>
                        ))}
                        {proj.responsive && (
                          <span className="work-pill pill-responsive">RESPONSIVE</span>
                        )}
                      </div>
                    </div>
                    <div className="work-desc">{proj.desc}</div>
                    <div className="work-submeta">
                      {proj.role && (
                        <>
                          <span className="work-role-tag">Role: {proj.role}</span>
                          <span>·</span>
                        </>
                      )}
                      <div className="work-stack-list">
                        {proj.stack && proj.stack.length > 0 ? (
                          proj.stack.map((tech) => (
                            <span key={tech} className="work-stack-chip">
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="work-stack-chip">TODO: add stack</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="work-meta">{proj.meta}</div>
                </a>

                {(proj.repo || hasShots) && (
                  <div className="work-row-actions">
                    {proj.repo && (
                      <a
                        href={proj.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-link"
                      >
                        REPO ↗
                      </a>
                    )}
                    {hasShots && (
                      <button
                        type="button"
                        className="work-action-btn"
                        onClick={() => toggleScreenshots(proj.idx)}
                        aria-expanded={isExpanded}
                      >
                        {isExpanded ? "HIDE SCREENSHOTS" : `SCREENSHOTS (${proj.screenshots.length})`}
                      </button>
                    )}
                  </div>
                )}

                {isExpanded && hasShots && (
                  <div className="work-screenshots-grid">
                    {proj.screenshots.map((shot, sIdx) => (
                      <div key={shot} className="work-screenshot-slot">
                        <img
                          src={shot}
                          width={640}
                          height={360}
                          alt={`${proj.title} screenshot ${sIdx + 1}`}
                          className="work-screenshot-img"
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                        <span className="work-screenshot-caption">
                          TODO: add {shot}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
