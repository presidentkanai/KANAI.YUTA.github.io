import type { Metadata } from "next";
import { Cpu, ShieldCheck } from "lucide-react";
import PageShell from "../PageShell";
import { projects } from "../content";

export const metadata: Metadata = {
  title: "Main Project",
};

const icons = {
  nft: ShieldCheck,
  othello: Cpu,
};

export default function ProjectsPage() {
  return (
    <PageShell title="Main Projects">
      <div className="grid gap-3 lg:grid-cols-2">
        {projects.map((project) => {
          const Icon = icons[project.id as keyof typeof icons];
          return (
            <article
              key={project.id}
              className="flex flex-col gap-6 rounded-2xl border border-line p-6 md:p-10"
            >
              <span className="grid size-14 place-items-center rounded-full bg-paper text-ink">
                <Icon size={26} aria-hidden="true" />
              </span>
              <h2 className="heading text-3xl md:text-4xl">{project.title}</h2>
              <p className="max-w-[36em] text-muted md:text-lg">
                {project.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-4">
                {project.tags.map((tag) => (
                  <li key={tag} className="pill">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
