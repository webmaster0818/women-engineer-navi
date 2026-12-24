import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "リクルートエージェントの口コミ・評判｜女性ITエンジニアの求人数は？",
  description:
    "リクルートエージェントの口コミ・評判を、公式掲載の利用者の声とApp Storeの評点（4.4・3,645件）で整理。求人数は公開約72万件・非公開約24万件（2026年11月30日時点）。面談の方法、断れるか、女性エンジニアが確認したい点も公式の記載で解説します。",
  keywords:
    "リクルートエージェント 口コミ, リクルートエージェント 評判, リクルートエージェント 女性, リクルートエージェント エンジニア",
  alternates: { canonical: "/reviews/recruit-agent/" },
  openGraph: { images: ["/og-default.png"],
    title: "リクルートエージェントの口コミ・評判｜女性ITエンジニアの求人数は？",
    description: "リクルートエージェントの口コミ・評判を、公式掲載の利用者の声とApp Storeの評点で整理。求人数・面談の方法・注意点を公式の記載で解説します。",
    url: "https://women-engineer.com/reviews/recruit-agent/",
    type: "article",
    siteName: "CareeHUB for woman",
    locale: "ja_JP",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "リクルートエージェントの口コミ・評判｜女性ITエンジニアの求人数は？",
  datePublished: "2026-04-27",
  dateModified: "2026-12-24",
  author: { "@type": "Organization", name: "CareeHUB for woman", url: "https://women-engineer.com" },
  publisher: { "@type": "Organization", name: "CareeHUB for woman", url: "https://women-engineer.com" },
  description: "リクルートエージェントの口コミ・評判を、公式掲載の利用者の声とApp Storeの評点で整理。求人数・面談の方法・注意点を公式の記載で解説します。",
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://women-engineer.com/reviews/recruit-agent/" },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "リクルートエージェントのIT・エンジニア求人数はどのくらいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式サイトのトップページには、全職種の合計で公開求人約72万件・非公開求人約24万件（2026年11月30日時点・採用予定数）と表示されています。IT・エンジニア職だけの件数は、この表示からは分かりません。公式の求人検索で職種「SE・ITエンジニア」を選ぶと、公開中の件数を確認できます。",
      },
    },
    {
      "@type": "Question",
      name: "女性担当者を指名できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式サイトのトップページとサービス紹介ページでは、女性の担当者を指名できるという記載を確認できませんでした（2026年12月24日確認）。希望がある場合は、申し込み後の連絡や面談の際に伝えて、対応できるかを確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "リクルートエージェントの非公開求人とは？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "非公開求人は、転職サイトやホームページなどインターネット上に掲載していない求人のことです。公式サイトの表示は約24万件（2026年11月30日時点）で、転職支援サービスに申し込んだ人に紹介されます。",
      },
    },
    {
      "@type": "Question",
      name: "リクルートエージェントは転職活動が初めてでも大丈夫ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "利用できます。公式サイトは、応募書類の添削、面接対策、年収交渉、入社日の調整、退職手続きのアドバイスまでをサポート内容として挙げています。転職を決めていない段階の相談も受け付けています。",
      },
    },
    {
      "@type": "Question",
      name: "リクルートエージェントの面談はオンラインでもできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "できます。公式サイトの面談の解説では、Zoomでのオンライン面談と電話面談が基本と説明しています。土日や平日の夜など、都合のつく時間に調整できるとも案内しています。ただし、求人状況によってはキャリアアドバイザーとの面談が難しい場合があるという注記もあります。",
      },
    },
    {
      "@type": "Question",
      name: "紹介された求人は断れますか？転職しなくても相談できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "どちらもできます。公式サイトのよくある質問では、紹介された求人に必ず応募する必要はなく、転職するかどうかも本人の自由と回答しています。今すぐの転職を考えていない段階の相談も受け付けています。",
      },
    },
  ],
};

export default function RecruitAgentReviewPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />

      {/* Hero */}
      <section className="relative py-12 md:py-16" style={{ background: "linear-gradient(135deg, #fef3c7 0%, #fff7ed 100%)" }}>
        <div className="mx-auto max-w-4xl px-4">
          <Breadcrumb items={[{ label: "ホーム", href: "/" }, { label: "エージェントレビュー", href: "/reviews/" }, { label: "リクルートエージェント" }]} />
          <div className="mt-4">
            <span className="inline-block rounded-full px-4 py-1 text-sm font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>総合型</span>
            <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              リクルートエージェントの口コミ・評判
              <span className="block text-lg font-medium text-text-light mt-2 md:text-xl">女性ITエンジニアの求人数は？検証</span>
            </h1>
            <p className="mt-4 text-text-light">最終更新: 2026年12月24日（求人数・サポート内容を公式サイトの現在の記載に更新）</p>
          </div>
        </div>
      </section>

      {/* 総合評価 */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-xl border p-6 md:p-8" style={{ borderColor: "#d9c7b8" }}>
            <h2 className="text-2xl font-bold mb-6">総合評価</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-5xl font-bold" style={{ color: "#7c3a55" }}>4.2</span>
                  <span className="text-text-light text-lg">/ 5.0</span>
                </div>
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className="text-2xl" style={{ color: star <= 4 ? "#f59e0b" : "#d9c7b8" }}>★</span>
                  ))}
                </div>
                <p className="text-text-light text-sm">
                  全職種を扱う総合型の転職エージェント。公式サイトの求人数は公開約72万件・非公開約24万件（2026年11月30日時点）です。IT専門ではないため、技術面の相談はIT特化型との併用も検討してください。
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { label: "求人数", score: 5 },
                  { label: "転職実績", score: 5 },
                  { label: "大手求人", score: 5 },
                  { label: "IT特化度", score: 3 },
                  { label: "女性への配慮", score: 3 },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="w-32 text-sm font-medium">{item.label}</span>
                    <div className="h-2 flex-1 rounded-full" style={{ backgroundColor: "#e4d6c8" }}>
                      <div className="h-2 rounded-full" style={{ width: `${(item.score / 5) * 100}%`, backgroundColor: "#7c3a55" }} />
                    </div>
                    <span className="text-sm font-bold" style={{ color: "#7c3a55" }}>{item.score}.0</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 pt-5 border-t" style={{ borderColor: "#e4d6c8" }}>
              <p className="text-xs font-bold mb-2" style={{ color: "#7c3a55" }}>評価の付け方（当サイトの判断基準）</p>
              <p className="text-xs leading-relaxed mb-2" style={{ color: "#8a7566" }}>
                各項目は、下記を公式サイトで確認して編集部が5段階で付けています。総合評価は各項目を総合した編集部の判断で、利用者アンケートや当サイトの利用実績にもとづく数値ではありません。広告・提携の有無は評価に反映していません。
              </p>
              <ul className="text-xs leading-relaxed list-disc list-inside" style={{ color: "#8a7566" }}><li>求人数：公式が公開している求人件数</li><li>転職実績：公式が公開している転職決定の実績値</li><li>大手求人：公式の掲載企業に占める大手企業の比重</li><li>IT特化度：公式の全求人に対するIT・エンジニア職の比重</li><li>女性への配慮：公式に記載のある女性専任の担当・産育休や時短求人の扱い</li></ul>
            </div>
          </div>
        </div>
      </section>

      {/* 基本情報テーブル */}
      <section className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">基本情報</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse rounded-lg overflow-hidden">
              <tbody>
                {[
                  ["サービス名", "リクルートエージェント"],
                  ["運営会社", "株式会社インディードリクルートパートナーズ（2025年4月に株式会社リクルートから分社）"],
                  ["設立", "1977年11月（リクルートキャリア設立）"],
                  ["タイプ", "総合型転職エージェント"],
                  ["求人数", "公開約72万件・非公開約24万件（全職種の合計・採用予定数。2026年11月30日時点の公式表示）"],
                  ["対応エリア", "全国・海外"],
                  ["対応職種", "IT・営業・事務・企画・経営・医療・建築など全職種"],
                  ["利用料金", "無料"],
                  ["女性アドバイザー", "公式の記載を確認できず（希望は面談の際に相談）"],
                  ["リモート求人", "在宅勤務可の求人の掲載あり（割合は公式に記載なし）"],
                  ["面談の方法", "Zoomでのオンライン面談・電話面談が基本（土日・平日夜の調整も可）"],
                  ["公式サイト", "r-agent.com"],
                ].map(([label, value], i) => (
                  <tr key={label} className={i % 2 === 0 ? "bg-white" : ""} style={i % 2 !== 0 ? { backgroundColor: "#f0e7dd" } : {}}>
                    <th className="px-4 py-3 text-left text-sm font-bold w-40" style={{ borderBottom: "1px solid #d9c7b8", color: "#7c3a55" }}>{label}</th>
                    <td className="px-4 py-3 text-sm" style={{ borderBottom: "1px solid #d9c7b8" }}>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-text-light mt-3">※求人数・面談の方法・利用料金は2026年12月24日に公式サイトで確認しました。運営会社・設立は2026年7月に確認した内容です。求人数・サービス内容は変動するため、最新情報は公式サイトをご確認ください。</p>
        </div>
      </section>

      {/* 会社概要 */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">リクルートエージェントとは</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              リクルートエージェントは、株式会社インディードリクルートパートナーズ（2025年4月に株式会社リクルートの人材紹介事業を分社化）が運営する、全業界・全職種の転職エージェントです。公式サイトの求人数は公開約72万件・非公開約24万件（2026年11月30日時点）で、職種の区分に「SE・ITエンジニア」があります。実績については、厚生労働省「人材サービス総合サイト」に報告された就職者数（4か月以上の有期と無期・2025年度実績）を根拠に「転職決定数No.1」と表示しています（2026年5月時点の集計）。IT職に限った順位ではありません。
            </p>
            <p>
              サポート内容は、求人の紹介、応募書類の添削、面接対策、面接日程の調整、年収交渉、退職手続きのアドバイスです。面接対策では「面接で注目される部分」や過去事例をもとにした「採用者の傾向」を企業ごとに伝えるほか、登録者限定の「面接力向上セミナー」とAIによる面接対策サービスも案内しています。
            </p>
            <p>
              女性の転職については、公式の解説記事（2026年8月更新）が「適用条件や運用状況は転職エージェントに確認しましょう」と勧めています。求人票には制度の有無しか書かれていないことが多いため、在宅勤務や時短勤務は、使える条件と実際の利用状況まで担当者に聞いてもらうのが確実です。
            </p>
            <p>
              利用は無料です。求人を出す企業からの紹介手数料で運営しており、入社した人が半年以内に退職した場合は企業へ返金するルールがあると説明しています。
            </p>
          </div>
        </div>
      </section>

      {/* 女性エンジニアへの強み */}
      <section className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">女性エンジニアに対する強み</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "求人の選択肢が広い",
                desc: "公開求人約72万件・非公開求人約24万件（2026年11月30日時点）。Web系やSIerだけでなく、メーカーや金融の社内SEなど、業界をまたいで比べたい場合に向いています。",
              },
              {
                title: "在職中でも進めやすい",
                desc: "面談はZoomと電話が基本で、土日や平日の夜にも調整できます。企業との面接日程の調整と条件交渉は担当者が代行します。",
              },
              {
                title: "転職を決めていない段階でも相談できる",
                desc: "公式のよくある質問で、相談だけの利用も受け付け、転職するかどうかは本人の自由と回答しています。紹介された求人に必ず応募する必要もありません。",
              },
              {
                title: "企業ごとの面接対策",
                desc: "各企業の「面接で注目される部分」や採用者の傾向を伝えると案内しています。登録者限定の面接力向上セミナーと、AIによる面接対策サービスもあります。",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-white p-6" style={{ border: "1px solid #d9c7b8" }}>
                <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>{item.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 口コミ・評判 */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-2">リクルートエージェントの口コミ・評判</h2>
          <p className="text-xs leading-relaxed mb-8" style={{ color: "#8a7566" }}>
            当サイトは、出典を示せない口コミの本文を掲載していません。ここに載せているのは、公式サイトで確認できた利用者の声（出典つき）と、公式情報から編集部が整理した注意点です。第三者の投稿は下記の口コミサイトでご確認ください。
          </p>
          <p className="text-xs text-text-light mb-8">
            ※以下はリクルートエージェント公式サイト（トップページ）に掲載されている「ご利用者の声」を要約・再構成したものです。出典元の原文とは異なります。利用者の属性は出典に記載されている範囲（年齢・職種）のみを記載しており、性別の記載は出典にありません。サービス内容は調査時点（2026年12月）のものであり、変更される場合があります。
          </p>

          <h3 className="text-xl font-bold mb-4" style={{ color: "#7c3a55" }}>公式サイト掲載の利用者の声（要約）</h3>
          <div className="space-y-4 mb-3">
            {[
              {
                reviewer: "29歳 システムエンジニア（公式サイト掲載）",
                text: "「なんとかして転職させよう」という感じではなく、まず転職すべきかどうかという部分から一緒に考えてくれたので、非常に信頼できた。",
              },
              {
                reviewer: "31歳 建築エンジニア（公式サイト掲載）",
                text: "模擬面接を通して「何をメインに伝えたらよいか」「企業側はどういう考えか」など、本番の面接で役に立ったことを学べた。",
              },
              {
                reviewer: "27歳 SE（公式サイト掲載）",
                text: "本番の面接前に、過去の質問例や面接の雰囲気などを教えてもらえたので、しっかり対策を練ることができて助かった。",
              },
            ].map((review, i) => (
              <div key={i} className="rounded-xl p-6" style={{ backgroundColor: "#efe3d8", border: "1px solid #ecdcce" }}>
                <p className="text-sm font-bold mb-2" style={{ color: "#7c3a55" }}>{review.reviewer}</p>
                <p className="text-sm text-text-light leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-text-light mb-8">
            出典: <a href="https://www.r-agent.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-primary">リクルートエージェント公式サイト トップページ「ご利用者の声」</a>（2026年12月24日参照）。公式サイトが発信している内容の要約のため、中立的な第三者の評価とは性質が異なります。
          </p>

          <h3 className="text-xl font-bold mb-4" style={{ color: "#7c3a55" }}>口コミの掲載状況（第三者サイトの評点・2026年12月24日確認）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ backgroundColor: "#f7f1ea" }}>
                  <th className="p-3 text-left">出典</th>
                  <th className="p-3 text-left">対象</th>
                  <th className="p-3 text-left">口コミの評価</th>
                  <th className="p-3 text-left">口コミ件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3"><a href="https://apps.apple.com/jp/app/id6499424428" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-primary">App Store</a></td>
                  <td className="p-3">転職 リクルートエージェント｜求人・仕事探しなら転職アプリで（デベロッパ: INDEED RECRUIT PARTNERS, CO., LTD.）</td>
                  <td className="p-3">4.4 / 5</td>
                  <td className="p-3">3,645件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed mb-8" style={{ color: "#8a7566" }}>
            App Store の評価は<strong>アプリに対する評価</strong>であり、担当アドバイザーの対応やサービス全体の質を表すものではありません。デベロッパ名は、当ページに記載している運営会社（インディードリクルートパートナーズ）と一致します。<strong>口コミの本文は著作権が投稿者にあるため、当サイトでは転載せず、評価と件数・出典リンクのみを掲載しています。</strong>数値は確認日時点のもので、変動します。
          </p>

          <h3 className="text-xl font-bold mb-4" style={{ color: "#c15f47" }}>利用前に知っておきたい注意点（編集部）</h3>
          <div className="space-y-4 mb-6">
            {[
              {
                reviewer: "総合型のため、IT専門特化のアドバイザーとは限らない",
                text: "リクルートエージェントは全職種対応の総合型エージェントで、担当アドバイザーがITエンジニア領域の専門とは限りません。技術スタックを踏まえた深い相談を重視する場合は、レバテックキャリアなどIT特化型エージェントとの併用が安心です。",
              },
              {
                reviewer: "求人数が膨大なぶん、自分での取捨選択も必要",
                text: "公開・非公開を合わせて約96万件（2026年11月30日時点の公式表示の合計）という規模のため、紹介・検索で出てくる求人の精査に時間がかかることがあります。面談でリモート可否・産休育休実績などの希望条件を具体的に伝えて、絞り込んで提案してもらうのがポイントです。",
              },
              {
                reviewer: "上記の利用者の声は公式サイト掲載のもの",
                text: "公式サイトが選んで掲載している内容のため、良い評価が中心です。第三者の投稿はみん評などの口コミサイトで確認できます。実際のサポートや担当者との相性は、無料面談で確かめるのが確実です。",
              },
            ].map((review, i) => (
              <div key={i} className="rounded-xl p-6" style={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca" }}>
                <p className="text-sm font-bold mb-2" style={{ color: "#c15f47" }}>{review.reviewer}</p>
                <p className="text-sm text-text-light leading-relaxed">{review.text}</p>
              </div>
            ))}
          </div>

          <div className="text-xs text-text-light mt-4 space-y-1">
            <p>出典・参考:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li><a href="https://www.r-agent.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-primary">リクルートエージェント公式サイト</a></li>
              <li><a href="https://minhyo.jp/r-agent" target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-primary">みん評 - リクルートエージェントの口コミ・評判</a></li>
            </ul>
          </div>
        </div>
      </section>

      {/* メリット・デメリット */}
      <section className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">メリット・デメリット</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-white p-6" style={{ border: "2px solid #7c3a55" }}>
              <h3 className="text-lg font-bold mb-4" style={{ color: "#7c3a55" }}>メリット</h3>
              <ul className="space-y-3">
                {[
                  "公開約72万件・非公開約24万件（2026年11月30日時点）の求人から、業界をまたいで比べられる",
                  "書類の添削、企業ごとの面接対策、日程調整、年収交渉まで無料で頼める",
                  "相談だけの利用や、紹介された求人を断ることもできる",
                ].map((merit, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span style={{ color: "#7c3a55" }} className="font-bold shrink-0">◎</span>
                    <span className="text-text-light">{merit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white p-6" style={{ border: "2px solid #c15f47" }}>
              <h3 className="text-lg font-bold mb-4" style={{ color: "#c15f47" }}>デメリット</h3>
              <ul className="space-y-3">
                {[
                  "求人状況によっては、キャリアアドバイザーとの面談が難しい場合がある（公式の注記）",
                  "全職種が対象のため、エンジニア職の希望条件は自分で具体的に伝える必要がある",
                ].map((demerit, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span style={{ color: "#c15f47" }} className="font-bold shrink-0">△</span>
                    <span className="text-text-light">{demerit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 利用の流れ */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">利用の流れ</h2>
          <div className="space-y-6">
            {[
              { step: "1", title: "無料会員登録", desc: "公式サイトから基本情報・職歴・希望条件を入力して登録します。" },
              { step: "2", title: "キャリアアドバイザーとの面談", desc: "Zoomまたは電話での面談が基本です。経験と希望条件を伝えます。担当者についての希望もこの段階で相談してください。" },
              { step: "3", title: "求人紹介", desc: "面談内容をもとに、条件に合う求人が、非公開求人も含めて紹介されます。応募するかどうかは自分で決められます。" },
              { step: "4", title: "書類添削・面接対策", desc: "担当者による応募書類の添削と、応募先の企業に合わせた面接対策を受けられます。" },
              { step: "5", title: "内定・入社", desc: "年収交渉、入社日の調整、退職手続きのアドバイスを受けられます。" },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white font-bold" style={{ backgroundColor: "#7c3a55" }}>{item.step}</div>
                <div>
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-sm text-text-light mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* おすすめ・向いていない */}
      <section className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">こんな女性におすすめ / 向いていない人</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-white p-6" style={{ border: "1px solid #d9c7b8" }}>
              <h3 className="text-lg font-bold mb-4" style={{ color: "#7c3a55" }}>おすすめの方</h3>
              <ul className="space-y-2">
                {[
                  "IT業界に限らず、事業会社の社内SEなども含めて比べたい女性エンジニア",
                  "在職中で、面談や日程調整を夜や土日に進めたい方",
                  "転職するかどうかを決める前に相談したい方",
                  "幅広い業界の選択肢を見たい方",
                  "非公開求人にアクセスしたい方",
                  "面接対策に不安がある方",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-light"><span style={{ color: "#7c3a55" }}>●</span>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-white p-6" style={{ border: "1px solid #d9c7b8" }}>
              <h3 className="text-lg font-bold mb-4" style={{ color: "#c15f47" }}>向いていない方</h3>
              <ul className="space-y-2">
                {[
                  "IT分野に特化した専門的なサポートを求める方（レバテックキャリア推奨）",
                  "面談を必ず受けたい方（求人状況により難しい場合がある）",
                  "女性特化のきめ細かいサポートを求める方（type女性推奨）",
                ].map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-text-light"><span style={{ color: "#c15f47" }}>●</span>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <div className="mx-auto max-w-4xl px-4">
        <div className="bg-[#f0e7dd] border border-[#d9c7b8] rounded-lg p-5 my-8">
          <h3 className="text-base font-bold text-[#7c3a55] mb-3">関連記事</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Link href="/articles/age-40s/" className="text-sm text-gray-700 hover:text-[#7c3a55] transition-colors">{"\u2192"} 40代女性エンジニアの転職ガイド</Link>
            <Link href="/articles/workport-vs-recruit/" className="text-sm text-gray-700 hover:text-[#7c3a55] transition-colors">{"\u2192"} ワークポート vs リクルートエージェント比較</Link>
            <Link href="/articles/salary/" className="text-sm text-gray-700 hover:text-[#7c3a55] transition-colors">{"\u2192"} 女性エンジニアの年収ガイド｜平均年収と年収アップの方法</Link>
            <Link href="/articles/career-path/" className="text-sm text-gray-700 hover:text-[#7c3a55] transition-colors">{"\u2192"} キャリアパス設計ガイド｜5年後・10年後のキャリア設計</Link>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">よくある質問</h2>
          <div className="space-y-4">
            {faqData.mainEntity.map((faq: { name: string; acceptedAnswer: { text: string } }, i: number) => (
              <details key={i} className="group rounded-xl bg-white" style={{ border: "1px solid #d9c7b8" }}>
                <summary className="cursor-pointer list-none px-6 py-4 font-bold text-sm flex items-center justify-between">
                  <span><span style={{ color: "#7c3a55" }} className="mr-2">Q.</span>{faq.name}</span>
                  <span className="text-text-light group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-text-light leading-relaxed" style={{ borderTop: "1px solid #d9c7b8" }}>
                  <p className="pt-4"><span style={{ color: "#c15f47" }} className="font-bold mr-2">A.</span>{faq.acceptedAnswer.text}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12" style={{ backgroundColor: "#efe3d8" }}>
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">リクルートエージェントに相談する</h2>
          <p className="text-text-light mb-6">登録・相談は無料です。求人数や受付の条件は変わるため、申し込みの前に公式サイトで最新の内容をご確認ください。</p>
          <a href="https://www.tcs-asp.net/alink?AC=C139536&LC=RCTC2&SQ=58&isq=100" title="" target="_blank" rel="sponsored noopener" className="btn-cta">リクルートエージェントに無料相談する</a>
          <p className="mt-3 text-xs text-text-light">PR（アフィリエイト広告）・リクルートエージェント公式サイトへ移動します</p>
        </div>
      </section>
    </>
  );
}
