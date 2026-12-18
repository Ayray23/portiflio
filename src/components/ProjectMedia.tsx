import { CheckCircle2 } from "lucide-react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  /** Above-the-fold images load eagerly; everything else is lazy. */
  eager?: boolean;
  className?: string;
};

/**
 * Real screenshot when one exists, otherwise a clearly styled text-only card.
 * Both share one aspect ratio so cards never shift layout while loading.
 */
const ProjectMedia = ({ project, eager = false, className = "" }: Props) => {
  const { image } = project;

  if (image) {
    return (
      <div className={`aspect-video w-full overflow-hidden bg-secondary ${className}`}>
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="h-full w-full object-cover object-left-top"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${project.title}: no screenshot yet. Summary of what I built: ${project.built.slice(0, 2).join("; ")}`}
      className={`aspect-video w-full overflow-hidden bg-gradient-to-br from-primary/15 via-secondary to-accent/15 p-4 sm:p-5 flex flex-col gap-3 ${className}`}
    >
      <span className="self-start rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground">
        {project.label ?? "Project"}
      </span>
      <ul className="mt-auto space-y-2" aria-hidden="true">
        {project.built.slice(0, 2).map((item) => (
          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm font-medium leading-snug">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span className="line-clamp-2">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectMedia;
