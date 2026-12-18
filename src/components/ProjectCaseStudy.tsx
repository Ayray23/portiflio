import { ArrowLeft, ExternalLink, Github, CheckCircle2 } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { projectsBySlug } from "@/data/projects";
import { usePageMetadata } from "@/hooks/use-page-metadata";
import ProjectMedia from "@/components/ProjectMedia";

const ProjectCaseStudy = () => {
  const { slug } = useParams();
  const project = slug ? projectsBySlug[slug] : undefined;
  usePageMetadata({
    title: project ? `${project.title} | Raymond Adebisi` : "Project Not Found | Raymond Adebisi",
    description: project?.summary ?? "The requested project could not be found.",
    path: `/projects/${slug ?? ""}`,
    image: project?.image?.src,
    robots: project ? "index, follow" : "noindex, nofollow",
  });

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Project not found</h1>
          <Link to="/#portfolio" className="text-primary font-semibold">Back to selected work</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          <Link to="/#portfolio" className="inline-flex min-h-11 items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to selected work
          </Link>

          <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-10 items-center mb-14">
            <div>
              {project.label && <p className="text-accent font-semibold uppercase tracking-[0.18em] text-sm mb-4">{project.label}</p>}
              <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-5 break-words">{project.title}</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">{project.summary}</p>
              {project.stack && (
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.stack.split(" • ").map((item) => (
                    <span key={item} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm">{item}</span>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-3">
                {project.live && (
                  <Button asChild size="lg">
                    <a href={project.live.href} target="_blank" rel="noopener noreferrer">
                      {project.live.label} <ExternalLink className="ml-2 w-4 h-4" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                )}
                {project.source && (
                  <Button asChild variant="outline" size="lg">
                    <a href={project.source} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 w-4 h-4" aria-hidden="true" /> View source
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                )}
              </div>
              {project.accessNote && <p className="mt-4 text-sm text-muted-foreground">{project.accessNote}</p>}
            </div>
            <div className="rounded-2xl overflow-hidden border border-border shadow-2xl bg-secondary">
              <ProjectMedia project={project} eager />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <section className="rounded-2xl border border-border bg-card p-7">
              <p className="text-accent font-semibold uppercase tracking-widest text-xs mb-3">Who had the problem</p>
              <p className="text-muted-foreground leading-relaxed">{project.who}</p>
            </section>
            <section className="rounded-2xl border border-border bg-card p-7">
              <p className="text-accent font-semibold uppercase tracking-widest text-xs mb-3">What I built</p>
              <ul className="space-y-3">
                {project.built.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-border bg-card p-7">
              <p className="text-accent font-semibold uppercase tracking-widest text-xs mb-3">What you can do now</p>
              <ul className="space-y-3">
                {project.canDo.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="rounded-2xl bg-foreground text-background p-8 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Looking at my work for a frontend role?</h2>
            <p className="text-background/70 mb-6">See the rest of my selected work or read my CV.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" variant="secondary"><Link to="/#portfolio">More selected work</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-background/40 bg-transparent text-background hover:bg-background hover:text-foreground"><a href="/cv">View CV</a></Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectCaseStudy;
