import Image from "next/image";
import { projects, type Project } from "@/data/projects";
import styles from "./SelectedWork.module.css";

export function SelectedWork() {
  return (
    <section id="work" className="container" aria-labelledby="work-title">
      <h2 id="work-title" className={styles.heading}>
        Selected work
      </h2>
      {projects
        .filter((project) => project.featured)
        .map((project) => (
          <FeaturedProject key={project.id} project={project} />
        ))}
      <section className={styles.more} aria-labelledby="more-projects">
        <h3 id="more-projects">More projects</h3>
        {projects
          .filter((project) => !project.featured)
          .map((project) => (
            <CompactProject key={project.id} project={project} />
          ))}
      </section>
    </section>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  const { id, title, role, description, image, mobileImage } = project;

  return (
    <article className={styles.project} aria-labelledby={id}>
      <div className={styles.intro}>
        <p>{role}</p>
        <h3 id={id}>{title}</h3>
      </div>
      <div className={styles.preview} data-project={id}>
        <Image
          {...image}
          alt={image.alt}
          sizes={
            mobileImage
              ? "auto, (min-width: 81rem) 34rem, (min-width: 60rem) 42vw, (min-width: 36rem) 73vw, calc(95vw - 3.5rem - 2px)"
              : "auto, (min-width: 81rem) 40.625rem, (min-width: 60rem) 50vw, (min-width: 32rem) 87vw, calc(95vw - 3.5rem - 2px)"
          }
        />
        {mobileImage && (
          <Image
            {...mobileImage}
            alt={mobileImage.alt}
            className={styles.mobile}
            sizes="auto, (min-width: 81rem) 8.375rem, (min-width: 60rem) 11vw, 18vw"
          />
        )}
      </div>
      <div className={styles.details}>
        <p>{description}</p>
        <Technologies technologies={project.technologies} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function CompactProject({ project }: { project: Project }) {
  const { id, title, category, description, technologies, image } = project;

  return (
    <article className={styles.compact} aria-labelledby={id}>
      <div className={styles.title}>
        <h4 id={id}>{title}</h4>
        {category === "Commercial Project" && <small>{category}</small>}
      </div>
      <Image
        {...image}
        alt={image.alt}
        loading="lazy"
        sizes="auto, (min-width: 75rem) 15rem, (min-width: 62.5rem) 20vw, (min-width: 42rem) 12.5rem, 17rem"
      />
      <div>
        <p>{description}</p>
        <Technologies technologies={technologies} />
      </div>
      <ProjectLinks project={project} />
    </article>
  );
}

function Technologies({ technologies }: Pick<Project, "technologies">) {
  return (
    <ul className={styles.tech} aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { title, links } = project;
  return (
    <div className={styles.links}>
      <a href={links.live} aria-label={`Live website for ${title}`}>
        Live website
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path d="M3 13 13 3M4 3h9v9" />
        </svg>
      </a>
      {links.repositories.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          aria-label={`${label} repository for ${title}`}
        >
          {label}
        </a>
      ))}
    </div>
  );
}
