"use client";

import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { useLocale } from "next-intl";
import { GitHubRepo } from "@/lib/github";
import { projects } from "@/data/projects";

interface ProjectsSectionProps {
  githubProjects?: GitHubRepo[];
}

export function ProjectsSection({ githubProjects = [] }: ProjectsSectionProps) {
  const locale = useLocale();
  const isEn = locale.toLowerCase().startsWith("en");
  const selectedProjects = projects;

  return (
    <section id="projetos" className="border-t border-border/60 py-20 md:py-28">
      <div className="container mx-auto max-w-6xl px-6 md:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            {isEn ? "Projects" : "Projetos"}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            {isEn
              ? "Examples of web development"
              : "Exemplos de desenvolvimento web"}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {isEn
              ? "Real projects that show different layouts, content structures and levels of interactivity."
              : "Projetos reais que mostram diferentes layouts, estruturas de conteúdo e níveis de interatividade."}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {selectedProjects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-xs"
            >
              <div className="relative aspect-16/10 overflow-hidden border-b border-border/60 bg-muted">
                <Image
                  src={project.image}
                  alt={
                    isEn
                      ? `${project.title} project preview`
                      : `Prévia do projeto ${project.title}`
                  }
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-300 hover:scale-[1.02]"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold">{project.title}</h3>
                <p className="mt-2 min-h-16 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  {isEn ? "Visit project" : "Visitar projeto"}
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {githubProjects.length > 0 && (
          <div className="mt-14">
            <h3 className="flex items-center gap-2 text-xl font-bold">
              <Github size={18} className="text-primary" />
              {isEn ? "Other repositories" : "Outros repositórios"}
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {githubProjects.slice(0, 6).map((repo) => (
                <a
                  key={repo.id}
                  href={repo.homepage || repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-border/70 bg-card p-5 transition hover:border-primary/40"
                >
                  <span className="text-xs font-medium text-primary">
                    {repo.language || "Web"}
                  </span>
                  <h4 className="mt-2 font-semibold">{repo.formattedTitle}</h4>
                  {repo.description && (
                    <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                      {repo.description}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    {isEn ? "View project" : "Ver projeto"}
                    <ExternalLink size={12} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
