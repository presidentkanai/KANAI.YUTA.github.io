import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell page-enter py-24 md:py-32">
      <h1 className="display text-[clamp(2.25rem,8.5vw,6.5rem)]">
        Page not found
      </h1>
      <p className="mt-6 text-muted md:text-lg">
        お探しのページは見つかりませんでした。URLが変わったか、削除された可能性があります。
      </p>
      <Link href="/" className="button-pill mt-8">
        ホームに戻る
      </Link>
    </main>
  );
}
