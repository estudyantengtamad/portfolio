import React from "react";

export function Channel01Champion() {
  return (
    <section className="channel-panel" id="panel-01" role="tabpanel" aria-labelledby="tab-1">
      <span className="mono-kicker kicker-amber">01 / CHAMPION SIGNAL / TECHFEST 2019</span>

      <div className="champion-hero-card">
        <span className="notched-badge">CHAMPION · 2019</span>
        <div className="champion-hero-inner">
          <div className="champion-giant-1st" aria-label="Champion">1st</div>
          <div className="champion-main-info">
            <h2 className="champion-heading">
              Champion — Application at TechFest ICT Exposition 2019 — a senior high thesis booking system with no AI.
            </h2>
            <p className="champion-lede">
              A senior high thesis — school appointment booking system where students, teachers and offices reserve a slot instead of queueing outside a door. Every rule in it — slot generation, conflict detection, cancellation, the waiting queue — is hand-written logic. No model, no API, no shortcut.
            </p>
            <div>
              <span className="dashed-mint-chip">0% AI · 100% hand-written logic</span>
            </div>
          </div>
        </div>
      </div>

      <div className="fact-row-3up">
        <div className="fact-box">
          <div className="fact-num">Champion</div>
          <div className="fact-caption">APPLICATION · TECHFEST 2019</div>
        </div>
        <div className="fact-box">
          <div className="fact-num">Mar 16, 2019</div>
          <div className="fact-caption">STI COLLEGE FAIRVIEW</div>
        </div>
        <div className="fact-box">
          <div className="fact-num">Raw code</div>
          <div className="fact-caption">SENIOR HIGH THESIS · NO AI</div>
        </div>
      </div>

      <div className="evidence-block">
        <div className="certificate-frame">
          <div className="certificate-photo-wrap">
            <img
              src="/images/certificate.webp"
              width={802}
              height={1000}
              alt="Certificate of Recognition - Champion Application at TechFest 2019, STI College Fairview, awarded to Karl Vincent Alegrado with gold medal"
              className="certificate-photo"
              loading="lazy"
            />
          </div>

          <div className="certificate-caption-row">
            <span>CERT. OF RECOGNITION</span>
            <span>CHAMPION · APPLICATION</span>
            <span>TECHFEST 2019</span>
          </div>
        </div>

        <div className="evidence-narrative">
          <h3 className="evidence-title">The paper trail</h3>
          <p className="evidence-text">
            <strong>Certificate of Recognition</strong>, awarded <strong>Champion — Application</strong>, at the TechFest ICT Exposition, STI College Fairview, March 16, 2019. Signed by the Assistant Principal and the Principal.
          </p>
          <p className="evidence-text">
            The medal is the same one in the photo — no filter, no reprint. It represents a real-world system validated in public under scrutiny from academic evaluators and IT practitioners.
          </p>
        </div>
      </div>

      <hr className="hairline-separator" />

      <div className="champion-two-col">
        <div className="champion-left-pane">
          <h3 className="sub-channel-title">What it does</h3>
          <ul className="arrow-list">
            <li>Generates open slots per office schedule</li>
            <li>Blocks double-booking the moment a slot is taken</li>
            <li>Queues requests when a day fills up</li>
            <li>Handles reschedules and cancellations without losing the slot</li>
            <li>Issues a reference code the front desk can check</li>
          </ul>
        </div>

        <div className="champion-right-pane">
          <div className="narrative-block">
            <h4>Why it won</h4>
            <p>
              It solved a problem the judges could see happening in their own hallway, and it ran on rules anyone could read. The scheduling logic is deterministic: same inputs, same result, every time — which is exactly what a school office needs.
            </p>
          </div>

          <div className="narrative-block">
            <h4>How it was built</h4>
            <p>
              Interface, server and database written end to end. The scheduling rules are plain conditional logic — no model, no third-party booking engine, nothing that could return a different answer tomorrow than it did today.
            </p>
          </div>
        </div>
      </div>

      {/* Case Study: How the conflict guard works */}
      <div className="conflict-guard-block">
        <div className="conflict-guard-header">
          <h3 className="conflict-guard-title">How the conflict guard works</h3>
          <span className="conflict-guard-tag">DETERMINISTIC SLOT LOCK // TODO SNIPPET</span>
        </div>

        {/* TODO: Paste your real conflict guard snippet from the thesis booking system */}
        <pre className="conflict-code-block">
          <code>{`// TODO: Replace with actual conflict guard snippet from the thesis booking system
function guardConflict(officeId, date, slotStart, existingBookings) {
  return existingBookings.some(
    (b) => b.officeId === officeId && b.date === date && b.slotStart === slotStart && b.status !== "CANCELLED"
  );
}`}</code>
        </pre>

        <div className="conflict-shots-slot">
          <div className="work-screenshot-slot">
            <img
              src="/images/projects/thesis-1.webp"
              alt="Thesis booking system slot view"
              width={640}
              height={360}
              className="work-screenshot-img"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="work-screenshot-caption">TODO: add /images/projects/thesis-1.webp</span>
          </div>
          <div className="work-screenshot-slot">
            <img
              src="/images/projects/thesis-2.webp"
              alt="Thesis booking system conflict guard view"
              width={640}
              height={360}
              className="work-screenshot-img"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <span className="work-screenshot-caption">TODO: add /images/projects/thesis-2.webp</span>
          </div>
        </div>
      </div>
    </section>
  );
}
