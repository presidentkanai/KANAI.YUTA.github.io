import type { Metadata } from "next";
import PageShell from "../PageShell";
import { timeline } from "../content";

export const metadata: Metadata = {
  title: "About Me",
};

export default function AboutPage() {
  return (
    <PageShell title="About Me">
      <ol className="border-t border-line">
        {timeline.map((item) => (
          <li
            key={item.date}
            className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[10rem_minmax(0,1fr)] md:py-7 lg:grid-cols-[12rem_minmax(0,1fr)_minmax(0,1.4fr)] lg:items-baseline"
          >
            <p className="flex items-center gap-3 text-muted">
              {/* 塗りつぶし＝済んだこと、白抜き＝これからの予定 */}
              <span
                aria-hidden="true"
                className={`size-2.5 shrink-0 rounded-full border border-accent ${
                  item.planned ? "" : "bg-accent"
                }`}
              />
              <time
                dateTime={item.date.replace(".", "-")}
                className="font-display text-lg tabular-nums"
              >
                {item.date}
              </time>
            </p>
            <h2 className="text-xl font-bold md:text-2xl">{item.title}</h2>
            <p className="text-muted md:col-start-2 lg:col-start-3">
              {item.detail}
            </p>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
