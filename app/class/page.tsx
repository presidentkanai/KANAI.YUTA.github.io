import type { Metadata } from "next";
import PageShell from "../PageShell";
import { academic } from "../content";

export const metadata: Metadata = {
  title: "Class",
};

export default function ClassPage() {
  return (
    <PageShell title="Academic & Class">
      <div className="grid gap-3 lg:grid-cols-2">
        <section className="flex flex-col justify-between gap-10 rounded-2xl border border-line p-6 md:p-10">
          <div>
            <span className="pill text-muted">{academic.period}</span>
            <h2 className="mt-5 text-3xl font-bold md:text-4xl">
              {academic.school}
            </h2>
          </div>
          <p className="max-w-[36em] text-muted md:text-lg">
            {academic.detail}
          </p>
        </section>

        <section className="rounded-[2rem] bg-paper p-6 text-ink md:p-10">
          <h2 className="heading text-3xl md:text-4xl">Current Focus</h2>
          <ul className="mt-8 border-t border-ink/15">
            {academic.focus.map((item) => (
              <li
                key={item}
                className="border-b border-ink/15 py-4 font-medium md:text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
