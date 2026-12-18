import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { featuredProjects, projects, type Project } from "@/data/projects";
import ProjectMedia from "@/components/ProjectMedia";

const actionBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const primaryAction = `${actionBase} bg-primary text-primary-foreground hover:opacity-90`;
const secondaryAction = `${actionBase} border border-border bg-background hover:bg-secondary`;

const ProjectActions = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-2">
    {project.live && (
      <a href={project.live.href} target="_blank" rel="noopener noreferrer" className={primaryAction}>
        {project.live.label} <ExternalLink className="h-4 w-4" aria-hidden="true" />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    )}
    <Link to={`/projects/${project.slug}`} className={project.live ? secondaryAction : primaryAction}>
      View case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only"> for {project.title}</span>
    </Link>
    {project.source && (
      <a href={project.source} target="_blank" rel="noopener noreferrer" className={secondaryAction}>
        <Github className="h-4 w-4" aria-hidden="true" /> View source
        <span className="sr-only"> for {project.title} (opens in a new tab)</span>
      </a>
    )}
  </div>
);

const FeaturedCard = ({ project, first }: { project: Project; first: boolean }) => (
  <article
    className={`overflow-hidden rounded-2xl border border-border/70 bg-card ${
      first ? "md:col-span-2 md:grid md:grid-cols-2" : "flex flex-col"
    }`}
  >
    <ProjectMedia project={project} eager={first} className={first ? "md:h-full md:aspect-auto md:min-h-[300px]" : ""} />
    <div className="flex flex-1 flex-col p-5 md:p-7">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {project.label && (
          <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-foreground">{project.label}</span>
        )}
        {project.stack && <span className="text-xs font-medium text-muted-foreground">{project.stack}</span>}
      </div>
      <h3 className={`${first ? "text-2xl md:text-3xl" : "text-xl"} font-bold tracking-tight`}>{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">{project.contribution}</p>
      {project.accessNote && <p className="mt-3 text-xs text-muted-foreground">{project.accessNote}</p>}
      <div className="mt-5 border-t border-border pt-5">
        <ProjectActions project={project} />
      </div>
    </div>
  </article>
);

const Portfolio = () => (
  <section id="portfolio" className="bg-background py-20 md:py-28">
    <div className="container mx-auto px-4">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-accent">Selected work</p>
            <h2 className="mb-5 text-4xl font-bold tracking-tight md:text-6xl">
              Interfaces built for <span className="text-gradient">real users.</span>
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              Each project says who it was for, what I built, and what you can do with it now.
            </p>
          </div>
          <a
            href="https://github.com/Ayray23?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold transition-colors hover:text-accent"
          >
            All repositories on GitHub <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <FeaturedCard key={project.slug} project={project} first={index === 0} />
          ))}
        </div>

        <div id="all-projects" className="mt-16 scroll-mt-24">
          <h3 className="mb-6 text-2xl font-bold tracking-tight">All projects</h3>
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <li key={project.slug} className="flex flex-col rounded-xl border border-border/70 bg-card p-5">
                {project.label && <p className="mb-1 text-xs font-semibold text-accent">{project.label}</p>}
                <h4 className="text-base font-bold">{project.title}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                <div className="mt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
                  >
                    View case study <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> for {project.title}</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Portfolio;
