import React from "react";

function SkillEvidenceRow({ label, usedIn, accentColor }) {
  return (
    <div className="skill-evidence-row">
      <span className="skill-evidence-label">{label}</span>
      <div className="skill-evidence-chips">
        <span className="skill-used-prefix">Used in:</span>
        {usedIn.map((proj) => (
          <span key={proj} className={`skill-chip chip-${accentColor}`}>
            {proj}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Channel02Skillset() {
  const fullStackSkills = [
    { label: "JavaScript", usedIn: ["Kitty's Finds", "Pickle Legends", "Ground Zero", "Lifting Zone"] },
    { label: "React", usedIn: ["Kitty's Finds", "Lifting Zone"] },
    { label: "Python", usedIn: ["Ground Zero"] },
    { label: "Git", usedIn: ["Thesis", "Kitty's Finds", "Pickle Legends", "Ground Zero", "Lifting Zone", "Karlsthetics", "ECA"] }
  ];

  const mobileSkills = [
    { label: "Android Studio", usedIn: ["ECA"] },
    { label: "Java", usedIn: ["ECA"] },
    { label: "XML layouts", usedIn: ["ECA"] }
  ];

  const promptSkills = [
    "System prompts",
    "Structured JSON output",
    "Evaluation & testing",
    "Context design",
    "LLM API integration"
  ];

  const supportSkills = [
    "Diagnostics",
    "Networking basics",
    "OS setup & imaging",
    "Ticket triage",
    "User documentation"
  ];

  return (
    <section className="channel-panel" id="panel-02" role="tabpanel" aria-labelledby="tab-2">
      <div className="skillset-top-section">
        <span className="mono-kicker kicker-mint">02 / SKILLSET</span>

        <div className="skillset-header-wrap">
          <h2 className="section-headline">
            Three jobs, one habit: make the thing work, then make it understandable.
          </h2>
        </div>
      </div>

      <div className="lanes-grid-3">
        <div className="skill-lane">
          <div className="lane-top">
            <span className="lane-tag tag-amber">FULL-STACK</span>
            <h3 className="lane-title">Ships the whole thing</h3>
            <p className="lane-desc">
              Interface, server, database and the wiring between them. I'd rather own the full path from a button click to a stored row than hand off half of it.
            </p>
          </div>

          <div className="lane-meters">
            {fullStackSkills.map((s) => (
              <SkillEvidenceRow
                key={s.label}
                label={s.label}
                usedIn={s.usedIn}
                accentColor="amber"
              />
            ))}
          </div>

          <div className="lane-subgroup-label">MOBILE</div>
          <div className="lane-meters" style={{ paddingTop: 0 }}>
            {mobileSkills.map((s) => (
              <SkillEvidenceRow
                key={s.label}
                label={s.label}
                usedIn={s.usedIn}
                accentColor="amber"
              />
            ))}
          </div>
        </div>

        <div className="skill-lane">
          <div className="lane-top">
            <span className="lane-tag tag-mint">PROMPT ENGINEERING</span>
            <h3 className="lane-title">Makes models behave</h3>
            <p className="lane-desc">
              Writing prompts that hold their shape in production: structured output, tight constraints, failure cases tested on purpose. I know when a model helps — and when plain code is the honest answer.
            </p>
          </div>

          <div className="lane-meters">
            {promptSkills.map((label) => (
              <div key={label} className="skill-plain-row">
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="skill-lane">
          <div className="lane-top">
            <span className="lane-tag tag-violet">TECH SUPPORT</span>
            <h3 className="lane-title">Fixes it for real people</h3>
            <p className="lane-desc">
              Triage, hardware and software troubleshooting, setup, and documentation a non-technical user can follow. The part of the job that taught me what bad software feels like from the other side.
            </p>
          </div>

          <div className="lane-meters">
            {supportSkills.map((label) => (
              <div key={label} className="skill-plain-row">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="hairline-separator" />

      <div className="skillset-closer-two-col">
        <div className="skillset-quote">
          “Support taught me the requirements. Programming let me remove them.”
        </div>
        <div className="skillset-closer-body">
          Most of what I know about writing usable software came from watching someone fail to use something else. The thesis booking app started the same way — a line of students outside an office door.
        </div>
      </div>
    </section>
  );
}
