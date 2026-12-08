import type { Metadata } from "next";
import { Flag, Rocket } from "lucide-react";
import PageShell from "../PageShell";
import { goals } from "../content";

export const metadata: Metadata = {
  title: "Vision",
};

const icons = {
  company: Rocket,
  f1: Flag,
};

export default function VisionPage() {
  return (
    <PageShell title="My Vision">
      <div className="border-t border-line">
        {goals.map((goal) => {
          const Icon = icons[goal.id as keyof typeof icons];
          return (
            <section
              key={goal.id}
              className="grid gap-6 border-b border-line py-10 md:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-12"
            >
              <div>
                <span className="grid size-14 place-items-center rounded-full bg-paper text-ink">
                  <Icon size={26} aria-hidden="true" />
                </span>
                <h2 className="display mt-6 text-[clamp(2rem,6vw,5.5rem)]">
                  {goal.title}
                </h2>
              </div>
              <div>
                <p className="text-lg font-bold text-accent md:text-xl">
                  {goal.subtitle}
                </p>
                <p className="mt-3 max-w-[36em] text-muted md:text-lg">
                  {goal.description}
                </p>
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
