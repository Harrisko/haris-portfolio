import Image from "next/image";

const skills = [
  "Webflow",
  "Figma",
  "HTML",
  "CSS",
  "JavaScript",
  "Responsive Design",
  "CMS",
  "Animations",
];

export default function About() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about__inner">
        <div className="about__portrait-frame">
          <Image
            className="about__portrait"
            src="/images/potrait/haris-vila.webp"
            alt="Portrait of Haris Vila"
            width={1280}
            height={1280}
            sizes="(max-width: 680px) 78vw, (max-width: 900px) 36vw, 360px"
          />
        </div>

        <div className="about__content">
          <p className="about__eyebrow">
            <span aria-hidden="true" />
            ABOUT ME
          </p>
          <h2 className="about__title" id="about-title">
            A little about me
          </h2>

          <div className="about__copy">
            <p>
              I&apos;m a Web Developer with 2–3 years of experience creating
              clean, modern, and user-friendly websites.
            </p>
            <p>
              With skills in Webflow, Figma, HTML, CSS, and JavaScript, I
              combine design and development to build responsive websites that
              look great and work seamlessly across all devices.
            </p>
            <p>
              I enjoy working with small businesses, startups, and growing
              brands, helping them establish a strong online presence through
              thoughtful design and reliable development.
            </p>
            <p>
              My approach: Keep it clean, keep it functional, and make every
              detail count.
            </p>
          </div>

          <div className="about__skills">
            <h3 className="about__skills-title">Skills</h3>
            <ul className="about__skills-list">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
