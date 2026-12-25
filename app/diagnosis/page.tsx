import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import Diagnosis from "./Diagnosis";
import { AGENTS, QUESTIONS, type Key } from "./data";

export const metadata: Metadata = {
  title: "女性エンジニア向け転職エージェント診断｜8つの質問で無料診断【2026年】",
  description:
    "8つの質問に答えるだけで、女性エンジニアにおすすめの転職エージェント9社からあなたに合う1社を無料診断。経験段階・重視するサポート・働き方・志望領域から相性の良いエージェントが分かります。登録不要・完全無料。",
  alternates: { canonical: "https://women-engineer.com/diagnosis/" },
  openGraph: { images: ["/og-default.png"],
    title: "女性エンジニア向け転職エージェント診断｜8つの質問で無料診断",
    description:
      "8つの質問で、女性エンジニア向け転職エージェント9社からあなたに合う1社を無料診断。",
    url: "https://women-engineer.com/diagnosis/",
    type: "website",
  },
};

const faqs = [
  {
    question: "転職エージェント診断の結果はどう決まりますか？",
    answer:
      "8つの質問の回答ごとに、合う会社へ1〜2点を加え、合計点が最も高い会社を1社目、次に高い会社を2社目の候補として表示します。どの回答で何点が入るかは、このページの「診断の点数の付け方」ですべて公開しています。",
  },
  {
    question: "エージェント診断は無料ですか？",
    answer:
      "はい、完全無料でご利用いただけます。会員登録や個人情報の入力は不要で、8つの質問に答えるだけですぐに結果が分かります。",
  },
  {
    question: "診断結果のエージェントは必ず登録しないといけませんか？",
    answer:
      "いいえ、登録の義務はありません。診断結果は各エージェントの特徴をもとにした「相性の目安」です。結果を参考に、ランキングや各社の詳細ページで比較してご検討ください。",
  },
  {
    question: "診断結果はどう活用すればよいですか？",
    answer:
      "診断で相性の良いエージェントを軸に、ランキングで2〜3社を比較して併用するのがおすすめです。複数社に登録することで求人の比較や担当者との相性も見極めやすくなります。",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const agents = [
  { name: "ワークポート", tag: "未経験からの育成に強い", href: "/reviews/workport/" },
  { name: "type女性の転職エージェント", tag: "女性の転職支援に長年の実績", href: "/reviews/type-woman/" },
  { name: "レバテックキャリア", tag: "IT・Web特化で専門性が高い", href: "/reviews/levtech/" },
  { name: "ReWorks", tag: "フルリモート求人に特化", href: "/reviews/reworks/" },
  { name: "リクルートエージェント", tag: "全業界・全職種の総合型", href: "/reviews/recruit-agent/" },
  { name: "doda", tag: "エージェントとサイトを併用できる総合型", href: "/reviews/doda/" },
  { name: "Geekly", tag: "IT・Web・ゲーム業界に特化", href: "/reviews/geekly/" },
  { name: "Green", tag: "IT業界のカジュアル転職", href: "/reviews/green/" },
  { name: "テックゴー（TechGo）", tag: "年収交渉に強いIT特化型", href: "/reviews/techgo/" },
];

// 診断本体の集計順（同点のときに先に表示される順）と同じ
const ORDER: Key[] = ["workport", "reworks", "typewoman", "levtech", "recruit", "doda", "geekly", "green", "techgo"];

// 会社ごとに「どの回答で何点入るか」をまとめる（診断本体と同じデータから作る）
const scoreTable = ORDER.map((key) => ({
  key,
  picks: QUESTIONS.flatMap((q) =>
    q.options.filter((o) => o.scores[key]).map((o) => ({ label: o.label, point: o.scores[key] as number }))
  ),
}));

export default function DiagnosisPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4">
        <Breadcrumb
          items={[{ href: "/", label: "トップ" }, { label: "エージェント診断" }]}
        />
      </div>

      {/* Hero */}
      <section className="section-primary-light py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="eyebrow justify-center">Agent Diagnosis</p>
          <h1 className="mt-3 text-2xl md:text-4xl font-bold leading-tight">
            あなたに合う
            <span className="text-gradient">転職エージェント</span>
            を無料診断
          </h1>
          <p className="mt-4 text-text-light leading-relaxed">
            8つの質問に答えるだけ。転職エージェント9社から、あなたの状況・希望に合った1社を無料で診断します。登録不要・所要1分。
          </p>
        </div>
      </section>

      {/* Tool */}
      <section className="py-10">
        <div className="max-w-2xl mx-auto px-4">
          <Diagnosis />
        </div>
      </section>

      {/* 9社の特徴 */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center">
            診断で比較する9つの転職エージェント
          </h2>
          <p className="mt-2 text-sm text-text-light text-center">
            それぞれ強みやサポートの特徴が異なります
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {agents.map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="block rounded-lg border border-border bg-white p-4 hover:border-primary transition-colors group"
              >
                <p className="text-sm font-bold text-text group-hover:text-primary">
                  {a.name}
                </p>
                <p className="mt-1 text-xs text-text-light">{a.tag}</p>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/ranking/" className="btn-outline text-sm">
              9社の詳しい比較ランキングを見る
            </Link>
          </div>
        </div>
      </section>

      {/* 点数の付け方 */}
      <section id="scoring" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center">診断の点数の付け方</h2>
          <p className="mt-3 text-sm text-text-light leading-relaxed">
            回答ごとに下の点数を加え、合計が最も高い会社を表示します。質問に答えなくても、当てはまる項目が多い会社を探す早見表として使えます。合計が同点の場合は、表の上にある会社が先に表示されます。
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#f7f1ea]">
                  <th className="p-3 text-left border border-border">転職エージェント</th>
                  <th className="p-3 text-left border border-border">点数が入る回答（かっこ内は点数）</th>
                </tr>
              </thead>
              <tbody>
                {scoreTable.map(({ key, picks }) => (
                  <tr key={key}>
                    <th className="p-3 text-left align-top border border-border font-bold min-w-[8rem]">
                      <Link href={AGENTS[key].href} className="text-primary underline">{AGENTS[key].name}</Link>
                    </th>
                    <td className="p-3 align-top border border-border text-text-light">
                      <ul className="space-y-1">
                        {picks.map((p) => (
                          <li key={p.label}>{`${p.label}（${p.point}点）`}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-text-light leading-relaxed">
            点数は、各社の公開情報と特徴をもとに編集部が決めたものです。利用者の満足度や内定率を表す数値ではありません。9社のうち、テックゴーとリクルートエージェントの紹介ページには広告リンクがあります。
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
            よくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details key={f.question} className="group card">
                <summary className="cursor-pointer text-sm font-bold text-text list-none flex justify-between items-center">
                  {f.question}
                  <span className="ml-4 shrink-0 text-primary transition-transform group-open:rotate-180">
                    &#9660;
                  </span>
                </summary>
                <p className="mt-3 text-sm text-text-light leading-relaxed">
                  {f.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
