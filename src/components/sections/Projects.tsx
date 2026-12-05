import Image from "next/image";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="projects__inner">
        <header className="projects__header">
          <p className="projects__eyebrow">
            <span aria-hidden="true" />
            SELECTED WORK
          </p>
          <h2 className="projects__title" id="projects-title">
            Projects
          </h2>
        </header>

        <div className="projects__list">
          {projects.map((project, index) => (
            <article className="project" key={project.id}>
              <a
                className="project__preview"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} website in a new tab`}
              >
                <Image
                  className="project__image"
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(max-width: 680px) calc(100vw - 40px), (max-width: 900px) calc(60vw - 30px), 650px"
                />
                <span className="project__preview-label" aria-hidden="true">
                  VISIT SITE <span>↗</span>
                </span>
              </a>

              <div className="project__details">
                <p className="project__number" aria-label={`Project ${index + 1}`}>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="project__copy">
                  <h3 className="project__title">{project.title}</h3>
                  <p className="project__description">{project.description}</p>
                </div>
                <ul className="project__technologies" aria-label="Technologies">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                <a
                  className="project__website-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Website <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
