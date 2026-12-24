"use client";

import { useState } from "react";
import Link from "next/link";
import { AGENTS, QUESTIONS, type Key } from "./data";

const RELATED: Record<Key, { href: string; label: string }[]> = {
  workport: [
    { href: "/articles/beginner/", label: "未経験からエンジニアになる現実のロードマップ" },
    { href: "/articles/tokyo-women-training/", label: "東京都の女性ITエンジニア育成事業（受講料無料）" },
  ],
  reworks: [
    { href: "/articles/remote-jobs/", label: "在宅・リモート転職ガイド" },
    { href: "/articles/regional-remote/", label: "地方在住×フルリモートで転職する" },
  ],
  typewoman: [
    { href: "/articles/mama-engineer/", label: "ママエンジニアの働き方ガイド" },
    { href: "/articles/after-maternity/", label: "産休・育休後の転職｜復帰と転職の判断基準" },
  ],
  levtech: [
    { href: "/articles/salary/", label: "女性エンジニアの年収実データと年収アップ術" },
    { href: "/articles/negotiation/", label: "年収交渉術｜タイミングと伝え方" },
  ],
  recruit: [
    { href: "/articles/how-to-choose/", label: "転職エージェントの選び方7つのチェックポイント" },
    { href: "/articles/schedule/", label: "転職活動のスケジュールと期間の目安" },
  ],
  doda: [
    { href: "/articles/agent-vs-site/", label: "転職エージェントと転職サイトの違い" },
    { href: "/articles/how-to-choose/", label: "転職エージェントの選び方7つのチェックポイント" },
  ],
  geekly: [
    { href: "/articles/game-industry/", label: "ゲーム業界へ転職するガイド" },
    { href: "/articles/salary-by-job/", label: "職種別の年収相場（主要12職種）" },
  ],
  green: [
    { href: "/articles/casual-interview/", label: "カジュアル面談の活用ガイド" },
    { href: "/articles/job-hunting-while-employed/", label: "在職中の転職活動の進め方" },
  ],
  techgo: [
    { href: "/articles/techgo-career-mendan/", label: "テックゴーの無料キャリア面談を解説" },
    { href: "/articles/negotiation/", label: "年収交渉術｜タイミングと伝え方" },
  ],
};

const ZERO: Record<Key, number> = {
  workport: 0,
  reworks: 0,
  typewoman: 0,
  levtech: 0,
  recruit: 0,
  doda: 0,
  geekly: 0,
  green: 0,
  techgo: 0,
};

export default function Diagnosis() {
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<Key, number>>({ ...ZERO });

  const choose = (s: Partial<Record<Key, number>>) => {
    setScores((prev) => {
      const next = { ...prev };
      (Object.keys(s) as Key[]).forEach((k) => (next[k] += s[k] || 0));
      return next;
    });
    setStep((p) => p + 1);
  };

  const reset = () => {
    setScores({ ...ZERO });
    setStep(0);
  };

  const done = step >= QUESTIONS.length;
  const ranked = (Object.keys(scores) as Key[]).sort((a, b) => scores[b] - scores[a]);
  const best = ranked[0];
  const result = AGENTS[best];
  const second = AGENTS[ranked[1]];
  const related = RELATED[best];

  if (done) {
    return (
      <div className="rounded-lg border border-border bg-white p-6 md:p-8 text-center">
        <p className="eyebrow">Your Match</p>
        <p className="mt-3 text-xs text-text-light">あなたと相性が良いのは</p>
        <h3 className="mt-1 text-2xl font-bold" style={{ color: result.accent }}>
          {result.name}
        </h3>
        <p className="mt-1 text-sm text-text-light">{result.tagline}</p>
        <p className="mt-4 text-sm text-text leading-relaxed text-left">{result.reason}</p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href={result.href} className="btn-cta text-sm">
            {result.name}の詳細・口コミを見る
          </Link>
          <Link href="/ranking/" className="btn-outline text-sm">
            ランキングで全社を比較する
          </Link>
        </div>
        <div className="mt-6 rounded-lg border border-border bg-[#fffaf4] p-4 text-left">
          <p className="text-xs font-bold text-secondary">2社目の候補（併用がおすすめ）</p>
          <p className="mt-1.5 text-sm text-text">
            <span className="font-bold" style={{ color: second.accent }}>{second.name}</span>
            <span className="ml-2 text-xs text-text-light">{second.tagline}</span>
          </p>
          <p className="mt-1.5 text-xs text-text-light leading-relaxed">
            エージェントは2〜3社を併用すると求人の幅と比較の精度が上がります。
            <Link href={second.href} className="ml-1 underline font-semibold text-primary">
              {second.name}の詳細・口コミを見る
            </Link>
          </p>
        </div>
        <div className="mt-4 rounded-lg border border-border bg-white p-4 text-left">
          <p className="text-xs font-bold text-secondary">あなたの結果に合わせて読みたい記事</p>
          <div className="mt-2 space-y-1.5">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="block text-sm text-text hover:text-primary underline-offset-2 hover:underline">
                → {r.label}
              </Link>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={reset}
          className="mt-5 text-xs text-text-light underline hover:text-text"
        >
          もう一度診断する
        </button>
        <p className="mt-4 text-xs text-text-light leading-relaxed">
          ※ 本診断は各社の公開情報・特徴をもとにした相性の目安です。実際の求人やサポートには個人差があります。2〜3社を併用して比較するのが効果的です。
        </p>
      </div>
    );
  }

  const cur = QUESTIONS[step];
  return (
    <div className="rounded-lg border border-border bg-white p-6 md:p-8">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-bold text-primary">
          質問 {step + 1} / {QUESTIONS.length}
        </p>
        <div className="flex gap-1">
          {QUESTIONS.map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-6 rounded-full"
              style={{ backgroundColor: i <= step ? "#7c3a55" : "#ead9df" }}
            />
          ))}
        </div>
      </div>
      <h3 className="text-lg font-bold text-text mb-5">{cur.q}</h3>
      <div className="space-y-3">
        {cur.options.map((o) => (
          <button
            key={o.label}
            type="button"
            onClick={() => choose(o.scores)}
            className="block w-full text-left rounded-lg border border-border px-5 py-4 text-sm font-medium text-text hover:border-primary hover:bg-[#fffaf4] transition-colors"
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
