import { ExternalLink } from "@/components/ExternalLink";
import {
  imageSources,
  projects,
  type Project,
  type ProjectImage,
} from "@/data/projects";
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

function PreviewImage({
  image,
  sizes,
  className,
}: {
  image: ProjectImage;
  sizes: string;
  className?: string;
}) {
  const { src, width, height, alt } = image;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Serve pre-encoded screenshots without a second lossy encode.
    <img
      className={className}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      sizes={sizes}
      srcSet={imageSources(image)
        .map((source) => `${source.src} ${source.width}w`)
        .join(", ")}
      src={src}
    />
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
      <ExternalLink
        href={project.links.live}
        label={`Visit ${title}`}
        className={styles.preview}
        tabIndex={-1}
        data-project={id}
      >
        <PreviewImage
          image={image}
          sizes={
            mobileImage
              ? "auto, (min-width: 81rem) 34rem, (min-width: 60rem) 42vw, (min-width: 36rem) 73vw, calc(95vw - 3.5rem - 2px)"
              : "auto, (min-width: 81rem) 40.625rem, (min-width: 60rem) 50vw, (min-width: 32rem) 87vw, calc(95vw - 3.5rem - 2px)"
          }
        />
        {mobileImage && (
          <PreviewImage
            image={mobileImage}
            className={styles.mobile}
            sizes="auto, (min-width: 81rem) 8.375rem, (min-width: 60rem) 11vw, 18vw"
          />
        )}
      </ExternalLink>
      <div className={styles.details}>
        <p>{description}</p>
        <Technologies technologies={project.technologies} />
        <ProjectLinks project={project} />
        {project.note && <p className={styles.note}>{project.note}</p>}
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
      <ExternalLink
        href={project.links.live}
        label={`Visit ${title}`}
        className={styles.thumbnail}
        tabIndex={-1}
      >
        <PreviewImage
          image={image}
          sizes="auto, (min-width: 75rem) 15rem, (min-width: 62.5rem) 20vw, (min-width: 42rem) 12.5rem, 17rem"
        />
      </ExternalLink>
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
      <ExternalLink
        className="text-link underlined arrow"
        href={links.live}
        label={`Live website for ${title}`}
      >
        Live website
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path d="M3 13 13 3M4 3h9v9" />
        </svg>
      </ExternalLink>
      {links.repositories.map(({ label, href }) => (
        <ExternalLink
          key={href}
          className="text-link underlined"
          href={href}
          label={`${label} repository for ${title}`}
        >
          {label}
        </ExternalLink>
      ))}
    </div>
  );
}
