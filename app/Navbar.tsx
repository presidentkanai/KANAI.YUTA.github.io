"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
// 画像は import して使う。こうすると GitHub Pages の
// サブフォルダ（/KANAI.YUTA.github.io/）でも正しいパスになる。
import avatar from "./images/avatar.webp";
import { pages, site, socials } from "./content";
import { replayIntro } from "./Intro";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // メニューを開いている間は背景をスクロールさせない。Esc で閉じる。
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-[60] border-b border-line bg-bg/85 backdrop-blur-md">
        <div className="shell flex items-center justify-between gap-4 py-3">
          {/* 左上の写真：ホームに戻り、イントロをもう一度再生する */}
          <Link
            href="/"
            onClick={replayIntro}
            aria-label="ホームに戻る"
            className="group flex items-center gap-2.5 rounded-full border border-line py-1 pr-4 pl-1 transition-colors hover:border-paper"
          >
            <Image
              src={avatar}
              alt=""
              width={36}
              height={36}
              loading="eager"
              className="size-9 rounded-full object-cover transition-transform duration-300 group-hover:rotate-12"
            />
            <span className="font-display text-sm font-semibold tracking-wide">
              {site.wordmark}
            </span>
          </Link>

          {/* パソコン幅：中央のページリンク */}
          <nav
            aria-label="ページ"
            className="hidden items-center gap-1 rounded-full bg-paper p-1 text-sm text-ink lg:flex"
          >
            {pages.map((page) => {
              const isCurrent = pathname === page.href;
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`rounded-full px-4 py-1.5 transition-colors ${
                    isCurrent ? "bg-ink text-paper" : "hover:bg-ink/10"
                  }`}
                >
                  {page.name}
                </Link>
              );
            })}
          </nav>

          {/* パソコン幅：右のSNSリンク */}
          <ul className="hidden items-center gap-5 rounded-full border border-line px-5 py-2 text-sm lg:flex">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {social.name}
                </a>
              </li>
            ))}
          </ul>

          {/* スマホ幅：メニューボタン */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="メニューを開く"
            aria-expanded={isOpen}
            className="grid size-11 place-items-center rounded-full bg-paper text-ink transition-colors hover:bg-accent hover:text-white lg:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* スマホ幅：全画面メニュー */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="メニュー"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-bg px-3 pt-3 pb-8 lg:hidden"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="メニューを閉じる"
                autoFocus
                className="grid size-11 place-items-center rounded-full bg-paper text-ink transition-colors hover:bg-accent hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <nav aria-label="ページ" className="mt-8 border-t border-line">
              {[{ name: "Home", href: "/" }, ...pages].map((page) => {
                const isCurrent = pathname === page.href;
                return (
                  <Link
                    key={page.href}
                    href={page.href}
                    onClick={() => setIsOpen(false)}
                    aria-current={isCurrent ? "page" : undefined}
                    className="flex items-center justify-between border-b border-line py-5"
                  >
                    <span
                      className={`display text-[clamp(1.75rem,9vw,3.5rem)] ${
                        isCurrent ? "text-accent" : ""
                      }`}
                    >
                      {page.name}
                    </span>
                    <ArrowUpRight size={24} className="shrink-0 text-muted" />
                  </Link>
                );
              })}
            </nav>

            <ul className="mt-auto flex flex-wrap gap-2 pt-10">
              {socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
