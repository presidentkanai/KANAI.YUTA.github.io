import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import heroPhoto from "./images/hero.webp";
import Intro from "./Intro";
import { goals, pages, site } from "./content";

export default function Home() {
  return (
    <>
      <Intro />

      <main className="shell">
        {/* 写真とプロフィール */}
        <section className="grid gap-3 pt-3 lg:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem]">
            <Image
              src={heroPhoto}
              alt="雪山で虹色のミラーゴーグルをかけた Yuta Kanai のセルフィー"
              fill
              sizes="(min-width: 64rem) 50vw, 100vw"
              placeholder="blur"
              loading="eager"
              fetchPriority="high"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-12 rounded-2xl border border-line p-5 md:p-8">
            <div>
              <span className="pill text-muted">{site.badge}</span>
              <h1 className="heading mt-5 text-[clamp(2.25rem,4.4vw,4rem)]">
                {site.name}
              </h1>
              <p className="mt-2 text-[clamp(1.25rem,2.3vw,2rem)] leading-snug text-muted">
                {site.school}
                <br />
                {site.department}
              </p>
            </div>

            <ul className="border-t border-line">
              {pages.map((page) => (
                <li key={page.href} className="border-b border-line">
                  <Link
                    href={page.href}
                    className="group flex items-center justify-between gap-4 py-3"
                  >
                    <span className="text-lg md:text-xl">{page.name}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-paper px-3.5 py-1.5 text-sm text-ink transition-colors group-hover:bg-accent group-hover:text-white">
                      {page.action}
                      <ArrowUpRight size={16} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 画面幅いっぱいのロゴ文字（飾り） */}
        <p
          aria-hidden="true"
          className="wordmark display outline-text py-4 text-center whitespace-nowrap select-none md:py-6"
        >
          KANAI<span className="wordmark-dot">.</span>YUTA
        </p>

        {/* 自己紹介 */}
        <section className="grid gap-8 border-t border-line py-14 md:py-24 lg:grid-cols-2">
          <h2 className="heading text-[clamp(2.25rem,4.4vw,4rem)]">
            Hi, I&apos;m Yuta.
          </h2>
          <div>
            <ul className="flex flex-wrap gap-2">
              {site.interests.map((interest) => (
                <li key={interest} className="pill">
                  {interest}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[36em] md:text-lg md:leading-9">
              {site.intro}
            </p>
            <a href="#connect" className="button-pill mt-8">
              SNSでつながる
            </a>
          </div>
        </section>

        {/* 目標 */}
        <section className="rounded-[2rem] bg-paper p-6 text-ink md:p-10">
          <h2 className="heading text-4xl md:text-5xl">Vision</h2>
          <ul className="mt-8 border-t border-ink/15">
            {goals.map((goal) => (
              <li
                key={goal.id}
                className="grid gap-3 border-b border-ink/15 py-6 md:py-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end"
              >
                <p className="display text-[clamp(1.75rem,5.2vw,4.75rem)]">
                  {goal.title}
                </p>
                <p className="text-ink/70 md:text-lg lg:text-right">
                  {goal.subtitle}
                </p>
              </li>
            ))}
          </ul>
          <Link
            href="/vision"
            className="mt-8 inline-flex items-center gap-1 rounded-full bg-ink px-6 py-3 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-accent"
          >
            目標を見る
            <ArrowUpRight size={16} />
          </Link>
        </section>
      </main>
    </>
  );
}
