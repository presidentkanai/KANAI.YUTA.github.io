"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "./content";

const SEEN_KEY = "kanai-intro-seen";
const REPLAY_EVENT = "kanai:replay-intro";

// ロゴが通り抜ける方向。毎回ランダムに1つ選ぶ。
const SWEEPS = [
  { from: { x: "-110vw", y: "0vh" }, to: { x: "110vw", y: "0vh" } }, // 左 → 右
  { from: { x: "110vw", y: "0vh" }, to: { x: "-110vw", y: "0vh" } }, // 右 → 左
  { from: { x: "0vw", y: "-110vh" }, to: { x: "0vw", y: "110vh" } }, // 上 → 下
  { from: { x: "0vw", y: "110vh" }, to: { x: "0vw", y: "-110vh" } }, // 下 → 上
];

type Phase = "pending" | "playing" | "done";

/** 左上の写真（リセットボタン）から呼ぶ。イントロをもう一度再生する。 */
export function replayIntro() {
  try {
    sessionStorage.removeItem(SEEN_KEY);
  } catch {
    // プライベートブラウズなどで保存できなくても、そのまま続ける
  }
  delete document.documentElement.dataset.intro;
  window.dispatchEvent(new Event(REPLAY_EVENT));
}

export default function Intro() {
  const [phase, setPhase] = useState<Phase>("pending");
  const [sweep, setSweep] = useState(SWEEPS[0]);
  // リセットボタンからの再生かどうか（そのときだけ幕をフェードインさせる）
  const [isReplay, setIsReplay] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // 保存できない環境では、次回もイントロが流れるだけ
    }
    setPhase("done");
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const play = () => {
      if (reducedMotion) return;
      setSweep(SWEEPS[Math.floor(Math.random() * SWEEPS.length)]);
      setPhase("playing");
    };

    // 初回だけ再生。同じタブで見たことがあれば飛ばす。
    const alreadySeen = document.documentElement.dataset.intro === "done";
    const frame = requestAnimationFrame(() => {
      if (alreadySeen || reducedMotion) setPhase("done");
      else play();
    });

    const replay = () => {
      setIsReplay(true);
      play();
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(REPLAY_EVENT, replay);
    };
  }, []);

  // 再生中はキー操作でもスキップできる
  useEffect(() => {
    if (phase !== "playing") return;
    const onKey = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(event.key)) finish();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, finish]);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.dataset.intro = "done";
      }}
    >
      {phase !== "done" && (
        <motion.div
          key="intro"
          className="intro-overlay fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-bg"
          initial={isReplay ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={finish}
          aria-hidden="true"
        >
          {phase === "playing" && (
            <>
              <motion.p
                className="intro-rainbow display whitespace-nowrap text-[15vw] md:text-[12vw]"
                initial={sweep.from}
                animate={sweep.to}
                // 入りと出は速く、中央でゆっくり（読める時間をつくる）
                transition={{ duration: 3, ease: [0.15, 0.85, 0.85, 0.15] }}
                onAnimationComplete={finish}
              >
                {site.wordmark}
              </motion.p>
              <p className="absolute bottom-6 text-xs text-muted">
                クリック / タップでスキップ
              </p>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
