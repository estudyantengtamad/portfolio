import React from "react";

export function Channel04Profile() {
  return (
    <section className="channel-panel" id="panel-04" role="tabpanel" aria-labelledby="tab-4">
      <span className="mono-kicker kicker-dim">04 / PROFILE</span>

      <div className="profile-two-col">
        <div className="profile-left">
          <div className="profile-logic-badge">
            <span className="badge-dot"></span>
            <span>APPROACH // DETERMINISTIC LOGIC &amp; END-TO-END OWNERSHIP</span>
          </div>

          <h2 className="section-headline">
            A full-stack programmer who builds practical software end to end.
          </h2>
          {/* TODO: Replace these two paragraphs with 2–3 sentences in your own words */}
          <p className="body-copy">
            I build web and mobile applications from interface to database, focusing on clear state flows, readable logic, and interfaces people can use without guesswork. Where AI helps, I work with structured prompts and explicit constraints; where plain code is better, I keep it deterministic.
          </p>
          <p className="body-copy dim-copy">
            In senior high, my school appointment booking system won Champion — Application at the TechFest ICT Exposition at STI College Fairview (March 16, 2019). Combining full-stack development with hands-on tech support keeps me focused on how software actually holds up for real users.
          </p>
        </div>

        <div className="profile-right">
          <dl className="profile-dl">
            <div className="dl-row">
              <dt className="dl-term">Based in</dt>
              <dd className="dl-desc">Philippines</dd>
            </div>
            <div className="dl-row">
              <dt className="dl-term">Focus</dt>
              <dd className="dl-desc">Full-stack development</dd>
            </div>
            <div className="dl-row">
              <dt className="dl-term">Approach</dt>
              <dd className="dl-desc" style={{ color: "var(--mint)", fontWeight: 600 }}>
                Deterministic logic, readable code
              </dd>
            </div>
            <div className="dl-row">
              <dt className="dl-term">Also does</dt>
              <dd className="dl-desc">Prompt engineering &amp; tech support</dd>
            </div>
            <div className="dl-row">
              <dt className="dl-term">Award</dt>
              <dd className="dl-desc">Champion — Application (TechFest 2019)</dd>
            </div>
            <div className="dl-row">
              <dt className="dl-term">Status</dt>
              <dd className="dl-desc">Open to work and collaborations</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
