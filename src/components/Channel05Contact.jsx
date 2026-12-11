import React, { useState } from "react";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
  FORMSPREE_ENDPOINT,
  copyEmailToClipboard,
  downloadVCard
} from "../data/portfolio";

export function Channel05Contact({ onShowToast, formData, setFormData, submitStatus, setSubmitStatus }) {
  const [errors, setErrors] = useState({});

  const handleCopyEmail = () => copyEmailToClipboard(onShowToast);
  const handleSaveVCard = () => downloadVCard(onShowToast);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = "Name is required.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = "Email is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim()) {
      errs.message = "Message cannot be empty.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Inquiry] ${formData.projectType} from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Project Type: ${formData.projectType}\n` +
      `Budget: ${formData.budget}\n\n` +
      `Message:\n${formData.message}`
    );
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (FORMSPREE_ENDPOINT.includes("TODO_")) {
      setSubmitStatus({
        state: "error",
        message: "Form endpoint not configured yet (TODO: set FORMSPREE_ENDPOINT). Use the email fallback or Copy details."
      });
      onShowToast("Form endpoint not configured yet.");
      return;
    }

    setSubmitStatus({ state: "submitting", message: "" });
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          budget: formData.budget,
          message: formData.message
        })
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setSubmitStatus({
        state: "success",
        message: "Inquiry sent. I'll reply to your email soon."
      });
      onShowToast("Inquiry sent.");
      setFormData({
        name: "",
        email: "",
        projectType: "Web app",
        budget: "Let's discuss",
        message: ""
      });
    } catch (err) {
      setSubmitStatus({
        state: "error",
        message: "Could not send form right now. Please try the email fallback link below or copy details."
      });
      onShowToast("Failed to send inquiry.");
    }
  };

  const handleCopyDetails = () => {
    if (!validate()) return;
    const text =
      `To: ${EMAIL}\n` +
      `Subject: [Inquiry] ${formData.projectType} from ${formData.name}\n\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Project Type: ${formData.projectType}\n` +
      `Budget: ${formData.budget}\n\n` +
      `Message:\n${formData.message}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => onShowToast("Inquiry details copied to clipboard."),
        () => onShowToast("Could not copy to clipboard.")
      );
    } else {
      onShowToast("Clipboard not accessible in this browser.");
    }
  };

  return (
    <section className="channel-panel" id="panel-05" role="tabpanel" aria-labelledby="tab-5">
      <div className="contact-top-section">
        <span className="mono-kicker kicker-mint">05 / CONTACT</span>

        <div className="contact-heading-wrap">
          <h2 className="section-headline">
            Tell me what's broken, or what you want built.
          </h2>
        </div>

        <div className="contact-email-container">
          <a
            href={`mailto:${EMAIL}`}
            className="contact-email-link"
            aria-label={`Send email to ${EMAIL}`}
          >
            {EMAIL}
          </a>
          <button
            className="btn-copy-email"
            onClick={handleCopyEmail}
            type="button"
            aria-label="Copy email address to clipboard"
          >
            ⧉ Copy
          </button>
        </div>

        <div className="contact-links-row">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outlined-mono"
          >
            GitHub ↗
          </a>
          {LINKEDIN_URL ? (
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outlined-mono"
            >
              LinkedIn ↗
            </a>
          ) : (
            <span className="btn-outlined-mono" style={{ opacity: 0.6 }} title="TODO: Add LINKEDIN_URL">
              LinkedIn (TODO)
            </span>
          )}
          <a
            href={RESUME_URL}
            download
            className="btn-outlined-mono"
            title="TODO: Add resume.pdf"
          >
            Download résumé ↓
          </a>
          <button
            type="button"
            className="btn-outlined-mono"
            onClick={handleSaveVCard}
          >
            Save vCard (.vcf)
          </button>
        </div>
      </div>

      <hr className="hairline-separator" />

      <div className="contact-form-section">
        <div className="form-explainer">
          [ NOTE: Submits directly via Formspree. You can also copy the details or email me directly. ]
        </div>

        {submitStatus && submitStatus.state === "success" && (
          <div className="form-status-banner status-success" role="status">
            {submitStatus.message}
          </div>
        )}

        {submitStatus && submitStatus.state === "error" && (
          <div className="form-status-banner status-error" role="alert">
            {submitStatus.message}{" "}
            <a href={buildMailtoHref()}>Open email app instead ↗</a>
          </div>
        )}

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">
                Name *
              </label>
              <input
                id="contact-name"
                type="text"
                className={`form-input ${errors.name ? "input-error" : ""}`}
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <span className="form-error-msg">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">
                Email *
              </label>
              <input
                id="contact-email"
                type="email"
                className={`form-input ${errors.email ? "input-error" : ""}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <span className="form-error-msg">{errors.email}</span>}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="contact-type">
                Project type
              </label>
              <select
                id="contact-type"
                className="form-select"
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              >
                <option value="Web app">Web app</option>
                <option value="Mobile app">Mobile app</option>
                <option value="Automation-prompt engineering">Automation-prompt engineering</option>
                <option value="Tech support">Tech support</option>
                <option value="Something else">Something else</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-budget">
                Budget
              </label>
              <select
                id="contact-budget"
                className="form-select"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              >
                <option value="Under $500">Under $500</option>
                <option value="$500–1,500">$500–1,500</option>
                <option value="$1,500–5,000">$1,500–5,000</option>
                <option value="Let's discuss">Let's discuss</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">
              Message *
            </label>
            <textarea
              id="contact-message"
              className={`form-textarea ${errors.message ? "input-error" : ""}`}
              placeholder="Tell me what's broken or what you'd like to build..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            {errors.message && <span className="form-error-msg">{errors.message}</span>}
          </div>

          <div className="form-actions-row">
            <button
              type="submit"
              className="btn-primary-amber"
              disabled={submitStatus && submitStatus.state === "submitting"}
            >
              {submitStatus && submitStatus.state === "submitting" ? "Sending…" : "Send inquiry"}
            </button>
            <button
              type="button"
              className="btn-outlined-mono"
              onClick={handleCopyDetails}
            >
              Copy details instead
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
