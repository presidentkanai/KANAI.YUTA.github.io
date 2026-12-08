import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { pages, site, socials } from "./content";

export default function Footer() {
  return (
    <footer className="shell grid gap-3 pt-20 pb-3 lg:grid-cols-2">
      {/* SNS へのリンク */}
      <section
        id="connect"
        className="scroll-mt-24 rounded-[2rem] bg-paper p-6 text-ink md:p-10"
      >
        <h2 className="heading text-4xl md:text-5xl">Connect</h2>
        <ul className="mt-8 border-t border-ink/15">
          {socials.map((social) => (
            <li key={social.name} className="border-b border-ink/15">
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4"
              >
                <span className="font-medium">{social.name}</span>
                <span className="flex items-center gap-2 text-ink/65 transition-colors group-hover:text-accent">
                  {social.handle}
                  <ArrowUpRight size={18} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* サイト内リンクとコピーライト */}
      <div className="flex flex-col justify-between gap-12 rounded-2xl border border-line p-6 md:p-10">
        <p className="font-display text-sm font-semibold tracking-wide">
          {site.wordmark}
        </p>

        <nav aria-label="フッター">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3">
            {[{ name: "Home", href: "/" }, ...pages].map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-xs text-muted">
          &copy; 2026 Yuta Kanai. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
