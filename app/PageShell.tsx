import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  title: string;
  lead?: string;
  children: React.ReactNode;
};

/** 下層ページ共通の枠：戻るリンク・大きなタイトル・本文。 */
export default function PageShell({ title, lead, children }: Props) {
  return (
    <main className="shell page-enter">
      <header
        className={`grid gap-6 pt-8 pb-10 md:pt-12 md:pb-14 ${
          lead ? "lg:grid-cols-2 lg:items-end" : ""
        }`}
      >
        <div>
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-paper"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Home
          </Link>
          <h1 className="display mt-6 text-[clamp(2.25rem,8.5vw,6.5rem)]">
            {title}
          </h1>
        </div>
        {lead && <p className="max-w-[36em] text-muted md:text-lg">{lead}</p>}
      </header>
      {children}
    </main>
  );
}
