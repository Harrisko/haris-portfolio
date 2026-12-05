"use client";

import { FormEvent, useState } from "react";
import { Mail } from "lucide-react";
import { contactDetails } from "@/data/contact";

type SocialIconName = "instagram" | "linkedin" | "github";

function SocialIcon({ name }: { name: SocialIconName }) {
  const sharedProps = {
    "aria-hidden": true as const,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    focusable: false,
  };

  switch (name) {
    case "instagram":
      return (
        <svg {...sharedProps}>
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.1A2.9 2.9 0 0 0 4.1 7v10A2.9 2.9 0 0 0 7 19.9h10a2.9 2.9 0 0 0 2.9-2.9V7A2.9 2.9 0 0 0 17 4.1H7Z" />
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2.1a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8ZM17.6 5.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...sharedProps}>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.48v6.26ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z" />
        </svg>
      );
    case "github":
      return (
        <svg {...sharedProps}>
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.61 1.22 3.24.93.1-.72.39-1.22.71-1.5-2.47-.28-5.06-1.24-5.06-5.5 0-1.21.43-2.2 1.14-2.97-.12-.28-.5-1.42.11-2.96 0 0 .93-.3 3.06 1.13a10.65 10.65 0 0 1 5.57 0c2.12-1.43 3.05-1.13 3.05-1.13.61 1.54.23 2.68.11 2.96.71.77 1.14 1.76 1.14 2.97 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );
  }
}

export default function Contact() {
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setFeedback("Please complete your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Contact – ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\r\nEmail: ${email}\r\n\r\nMessage:\r\n${message}`,
    );
    const mailtoUrl = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;

    setFeedback("Your email app should open with this message. Review it and send it there.");

    // Use a real anchor activation synchronously within the form submit gesture.
    const mailtoLink = document.createElement("a");
    mailtoLink.href = mailtoUrl;
    mailtoLink.tabIndex = -1;
    mailtoLink.setAttribute("aria-hidden", "true");
    mailtoLink.style.position = "fixed";
    mailtoLink.style.left = "-10000px";
    document.body.appendChild(mailtoLink);
    mailtoLink.click();
    mailtoLink.remove();
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact__inner">
        <div className="contact__intro">
          <p className="contact__eyebrow">
            <span aria-hidden="true" />
            GET IN TOUCH
          </p>
          <h2 className="contact__title" id="contact-title">
            Let’s work together.
          </h2>
          <p className="contact__description">
            Have a project in mind? I’d love to hear about it.
          </p>
          <p className="contact__pricing">
            Every project is different. Pricing depends on the scope, complexity,
            and specific requirements. After a short discussion, I’ll provide a
            tailored quote for your project.
          </p>
          <nav className="contact__social-links" aria-label="Contact and social links">
            <a
              href={contactDetails.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <SocialIcon name="instagram" />
            </a>
            <a
              href={contactDetails.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <SocialIcon name="linkedin" />
            </a>
            <a
              href={contactDetails.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <SocialIcon name="github" />
            </a>
            <a href={`mailto:${contactDetails.email}`} aria-label="Email">
              <Mail aria-hidden="true" focusable="false" />
            </a>
          </nav>
        </div>

        <form className="contact__form" onSubmit={handleSubmit}>
          <div className="contact__field">
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>
          <div className="contact__field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>
          <div className="contact__field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              maxLength={5000}
              required
            />
          </div>
          <div className="contact__form-footer">
            <button
              className="contact__submit"
              type="submit"
            >
              Send Message
              <span aria-hidden="true">↗</span>
            </button>
            <p
              className="contact__feedback"
              aria-live="polite"
              role="status"
            >
              {feedback}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
