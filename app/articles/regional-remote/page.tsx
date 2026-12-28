import type { Metadata } from "next";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "地方在住でフルリモートのエンジニアに転職する方法｜女性が確認したい求人票の項目",
  description:
    "地方に住んだままフルリモートのエンジニアとして転職する手順をまとめました。国の調査でみる地方のテレワーク割合と家賃の差、求人票の「就業場所の変更の範囲」の読み方、出社を求められるリスクの確かめ方、育児・介護との両立まで解説します。",
  alternates: { canonical: "/articles/regional-remote/" },
  openGraph: { images: ["/og-default.png"],
    title: "地方在住でフルリモートのエンジニアに転職する方法｜女性が確認したい求人票の項目",
    description:
      "地方在住のままフルリモートのエンジニアに転職する手順と、求人票・労働条件通知書で確認したい項目を、国の調査と法令をもとに解説。",
    url: "https://women-engineer.com/articles/regional-remote/",
    type: "article",
    siteName: "CareeHUB for woman",
    locale: "ja_JP",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "地方在住でフルリモートのエンジニアに転職する方法｜女性が確認したい求人票の項目",
  datePublished: "2026-06-10",
  dateModified: "2026-12-28",
  author: {
    "@type": "Organization",
    name: "CareeHUB for woman",
    url: "https://women-engineer.com",
  },
  publisher: {
    "@type": "Organization",
    name: "CareeHUB for woman",
    url: "https://women-engineer.com",
  },
  description:
    "地方在住のままフルリモートのエンジニアに転職する手順と、求人票・労働条件通知書で確認したい項目を、国の調査と法令をもとに解説。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://women-engineer.com/articles/regional-remote/",
  },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "地方に住みながら東京の企業にフルリモートで転職できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "できます。ただし「リモート可」だけの求人には、週に数日の出社があるものも含まれます。求人票で「居住地不問」「出社なし」と書かれているかを見たうえで、労働条件通知書の「就業の場所」と「変更の範囲」に自宅がどう書かれているかを確認してください。2024年4月から、会社は採用時に就業場所の変更の範囲も明示することになっています。",
      },
    },
    {
      "@type": "Question",
      name: "地方在住でフルリモートだと年収は下がりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "会社の賃金制度によります。住む場所にかかわらず同じ給与表を使う会社もあれば、地域によって手当や基本給を変える会社もあるため、面接か内定時に「居住地で賃金が変わるか」「引っ越した場合に見直しがあるか」を確認してください。支出の面では家賃の差が大きく、総務省の令和5年住宅・土地統計調査では、民営借家の平均家賃は東京都が月94,802円、最も低い宮崎県が月46,290円です。",
      },
    },
    {
      "@type": "Question",
      name: "未経験や経験浅めでも地方からフルリモート転職できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "応募できる求人はありますが、入社後しばらくは出社して研修を受ける条件の会社もあります。実務経験が浅い場合は、通える範囲の会社や出社併用の働き方で経験を積み、その後にフルリモートへ移る方法も検討してください。応募時は「研修期間の出社の有無」「質問できる時間と手段」を確認すると、入社後の行き違いを減らせます。",
      },
    },
    {
      "@type": "Question",
      name: "地方移住×フルリモートは育児・介護と両立しやすいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "通勤の時間がなくなるため、送迎や通院の付き添いの予定は組みやすくなります。一方で、勤務時間中に育児や介護ができるとは限りません。中抜けの扱い、始業・終業時刻を変えられるか、子どもの急な発熱のときの連絡方法を入社前に確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "地方からフルリモート求人を探すのにおすすめの方法は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "転職サイトで「フルリモート」「完全在宅」「居住地不問」の条件を使って探し、求人票だけでは分からない出社の頻度や、同じように地方に住む社員がいるかは、面接か転職エージェントを通じて確認する方法が確実です。1社だけでは求人が偏るため、2〜3社を併用して比べてください。",
      },
    },
  ],
};

export default function ArticlePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
      />

      {/* Hero */}
      <section
        className="relative py-12 md:py-16"
        style={{ background: "linear-gradient(135deg, #efe3d8 0%, #f4e7da 100%)" }}
      >
        <div className="mx-auto max-w-4xl px-4">
          <Breadcrumb
            items={[
              { label: "ホーム", href: "/" },
              { label: "転職コラム", href: "/articles/category-index/" },
              { label: "地方在住でフルリモートに転職する方法" },
            ]}
          />
          <div className="mt-4">
            <span
              className="inline-block rounded-full px-4 py-1 text-sm font-bold text-white"
              style={{ backgroundColor: "#7c3a55" }}
            >
              地域別ガイド
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              地方在住でフルリモートのエンジニアに転職する方法
              <span className="block text-lg font-medium text-text-light mt-2 md:text-xl">
                女性が確認したい求人票の項目と、暮らしの費用の違い
              </span>
            </h1>
            <p className="mt-4 text-text-light">最終更新: 2026年12月28日</p>
          </div>
        </div>
      </section>

      {/* 目次 */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8", backgroundColor: "#f0e7dd" }}>
            <h2 className="text-lg font-bold mb-4">目次</h2>
            <ol className="space-y-2 text-sm">
              <li><a href="#sec1" className="hover:underline" style={{ color: "#7c3a55" }}>1. 地方に住んだままフルリモートで働けるか</a></li>
              <li><a href="#sec2" className="hover:underline" style={{ color: "#7c3a55" }}>2. 地方のテレワークの割合（国の調査）</a></li>
              <li><a href="#sec3" className="hover:underline" style={{ color: "#7c3a55" }}>3. 家賃と年収の考え方</a></li>
              <li><a href="#sec4" className="hover:underline" style={{ color: "#7c3a55" }}>4. 応募前に求人票で確認する項目</a></li>
              <li><a href="#sec5" className="hover:underline" style={{ color: "#7c3a55" }}>5. フルリモート求人の探し方（STEP）</a></li>
              <li><a href="#sec6" className="hover:underline" style={{ color: "#7c3a55" }}>6. 移住前に知るべき注意点</a></li>
              <li><a href="#sec7" className="hover:underline" style={{ color: "#7c3a55" }}>7. 女性のライフプランとの相性（育児・介護）</a></li>
              <li><a href="#sec8" className="hover:underline" style={{ color: "#7c3a55" }}>8. おすすめ転職エージェント</a></li>
              <li><a href="#sec10" className="hover:underline" style={{ color: "#7c3a55" }}>9. よくある質問</a></li>
            </ol>
          </div>
        </div>
      </section>

      {/* sec1 地方に住んだまま働けるか */}
      <section id="sec1" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">地方に住んだままフルリモートで働けるか</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              地方に住みながら、東京など離れた地域の会社でエンジニアとして働くことはできます。情報通信業はテレワークの経験者が最も多い業種で、国土交通省の令和7年度調査では、会社などに雇われて働く人の<strong>74.1%</strong>がテレワークをしたことがあると答えています（全業種では25.2%）。
            </p>
            <p>
              ただし、この数字には週に1日だけ在宅で働く人も含まれます。地方から応募するときに見分けたいのは、テレワークの有無ではなく<strong>「出社しなくても働き続けられる契約か」</strong>です。
            </p>
            <div className="rounded-xl border p-6 mt-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-4" style={{ color: "#7c3a55" }}>先に確認したい3つのこと</h3>
              <ul className="space-y-3">
                <li>1. 求人票に「居住地不問」「出社なし」と書かれているか</li>
                <li>2. 労働条件通知書の「就業の場所」と「変更の範囲」に、自宅がどう書かれているか</li>
                <li>3. 入社時の研修や年に数回の出社があるか。その交通費と宿泊費はだれが負担するか</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* sec2 地方のテレワークの割合 */}
      <section id="sec2" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">地方のテレワークの割合（国の調査）</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              テレワークをしたことがある人の割合は、住んでいる地域で2倍以上の差があります。
            </p>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#efe3d8" }}>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>住んでいる地域</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>テレワークをしたことがある</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>直近1年間に実施した</th>
                </tr>
              </thead>
              <tbody className="text-text-light">
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>首都圏（東京・埼玉・千葉・神奈川）</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>37.7%</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>28.1%</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>近畿圏（京都・大阪・兵庫・奈良）</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>25.0%</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>15.6%</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>中京圏（愛知・岐阜・三重）</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>22.8%</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>14.3%</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>地方都市圏（上記以外の道県）</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>17.2%</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>9.8%</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>全国</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>25.2%</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>16.8%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-text-light leading-relaxed mt-4 text-sm">
            出典：<a href="https://www.mlit.go.jp/report/press/content/001989216.pdf" target="_blank" rel="noopener noreferrer" className="underline">国土交通省「令和7年度 テレワーク人口実態調査」</a>（2026年3月公表・2026年12月28日確認）。雇われて働く人の回答です。
          </p>
          <p className="text-text-light leading-relaxed mt-4">
            地元の会社だけで探すと、テレワークのできる職場は見つけにくい可能性があります。勤務地を住んでいる県に限定せず、「フルリモート」「居住地不問」を条件に全国の求人から探すほうが、選択肢を広げられます。
          </p>
        </div>
      </section>

      {/* sec3 家賃と年収 */}
      <section id="sec3" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">家賃と年収の考え方</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              地方に住む利点として金額で確かめやすいのは家賃です。総務省の令和5年住宅・土地統計調査による、民営借家の1か月あたりの平均家賃は次のとおりです。
            </p>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#efe3d8" }}>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>地域</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>平均家賃（月）</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>東京都との差（年）</th>
                </tr>
              </thead>
              <tbody className="text-text-light">
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>東京23区</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>100,530円</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>—</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>東京都</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>94,802円</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>—</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>全国</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>65,496円</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>約35万円低い</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>青森県</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>46,340円</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>約58万円低い</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>宮崎県（最も低い）</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>46,290円</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>約58万円低い</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-text-light leading-relaxed mt-4 text-sm">
            出典：<a href="https://www.jili.or.jp/lifeplan/houseeconomy/10111.html" target="_blank" rel="noopener noreferrer" className="underline">生命保険文化センター（総務省「住宅・土地統計調査」令和5年をもとに作成）</a>（2026年12月28日確認）。年間の差は当サイトで計算しました。広さや築年数の違いは調整していません。
          </p>
          <p className="text-text-light leading-relaxed mt-4">
            年収は、住む場所で賃金を変える会社と変えない会社があります。内定前に<strong>「居住地によって基本給や手当が変わるか」「入社後に引っ越した場合に見直しがあるか」</strong>を聞いてください。車が必要な地域では、購入費と維持費も家賃の差から差し引いて考えます。
          </p>
        </div>
      </section>

      {/* sec4 求人票で確認する項目 */}
      <section id="sec4" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">応募前に求人票で確認する項目</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>
              会社は採用時に、「就業の場所及び従事すべき業務に関する事項」を書面などで示す必要があります。この事項には<strong>「就業の場所及び従事すべき業務の変更の範囲を含む」</strong>と定められています（労働基準法施行規則 第5条）。将来の出社や転勤の可能性を、口頭の説明ではなく書面で確かめられます。
            </p>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#efe3d8" }}>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>項目</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>見るところ</th>
                </tr>
              </thead>
              <tbody className="text-text-light">
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>就業の場所</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>「自宅」と書かれているか。本社の住所だけなら、在宅勤務の根拠になる規程を確認する</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>変更の範囲</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>「会社の定める場所」とあれば、出社や転勤を求められる可能性がある。どのような場合に変わるかを質問する</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>研修・定例の出社</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>入社時の研修、年に数回の全社会議などの頻度。交通費と宿泊費の負担</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>費用の負担</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>通信費・電気代・机や椅子の費用、パソコンの貸与の有無</td></tr>
                <tr><td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>勤務時間</td><td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>始業・終業の時刻、中抜けの扱い、連絡がつく必要のある時間帯</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-text-light leading-relaxed mt-4 text-sm">
            出典：<a href="https://laws.e-gov.go.jp/law/322M40000100023" target="_blank" rel="noopener noreferrer" className="underline">労働基準法施行規則（e-Gov法令検索）</a>（2026年12月28日確認）。表の「見るところ」は当サイトの整理です。
          </p>
        </div>
      </section>

      {/* sec5 探し方 STEP */}
      <section id="sec5" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">フルリモート求人の探し方（STEP）</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>「地方在住でも受かるフルリモート求人」にたどり着くための実践手順です。出社実態のミスマッチを防ぐことが最重要です。</p>
          </div>
          <div className="space-y-4">
            {[
              ["STEP1", "条件を「フルリモート×居住地不問」に固定する", "検索条件で『フルリモート』『完全在宅』『居住地不問』を必須に。『リモート可』だけの求人は週数日出社のハイブリッドが混ざるため、地方在住者は明確に除外する。"],
              ["STEP2", "媒体を役割で使い分ける", "総合型の転職サイト、IT特化型の転職サイト、女性向けの転職サイトを組み合わせる。扱う求人が異なるため、2〜3媒体を並行して比べる。"],
              ["STEP3", "IT特化×女性特化のエージェントに登録する", "求人票に出ない『出社頻度の実態』『地方在住者の在籍実績』『リモート手当』を確認してもらう。IT特化型には技術と職種の条件を、女性特化型には時短や両立の条件を中心に相談する。"],
              ["STEP4", "応募前に『フルリモートの持続性』を確認する", "経営陣がリモートをどう位置づけているか、過去に出社回帰がなかったかを質問。方針が変わったときに在宅勤務を続けられるかも聞いておく。"],
              ["STEP5", "オンライン前提で選考に臨む", "面接・コーディングテストもオンライン。GitHubやポートフォリオ、非同期で進めた実績を提示し、『離れていても問題なく働ける』ことを具体的に示す。"],
              ["STEP6", "内定後は労働条件通知書で『勤務地・出社義務』を書面確認", "口頭の『フルリモートでOK』だけで決めない。労働条件通知書の「就業の場所」と「変更の範囲」、在宅勤務の規程を文書で確認してから入社する。"],
            ].map(([step, title, desc], i) => (
              <div key={i} className="flex gap-4 rounded-xl border bg-white p-5" style={{ borderColor: "#d9c7b8" }}>
                <span className="flex-shrink-0 rounded-full px-3 py-1 h-fit text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>{step}</span>
                <div>
                  <h3 className="font-bold mb-1">{title}</h3>
                  <p className="text-sm text-text-light leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* sec6 注意点 */}
      <section id="sec6" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">移住前に知るべき注意点</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>地方移住×フルリモートは魅力的ですが、メリットだけを見て移住すると後悔します。先に現実的なコストとリスクを把握しておいてください。</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>1. リモート方針が将来変わるリスク</h3>
              <p className="text-text-light text-sm leading-relaxed">入社後に出社回帰となると、地方在住者は退職か遠距離通勤かの二択に。経営陣のリモートへの本気度と過去の方針変更を、入社前に必ず確認します。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>2. 車の費用が新たに発生</h3>
              <p className="text-text-light text-sm leading-relaxed">車が必要な地域では、購入費のほかにガソリン代・保険・税金・駐車場代がかかります。家賃が下がっても、この分は計算に入れておく必要があります。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>3. コミュニケーションが希薄になりがち</h3>
              <p className="text-text-light text-sm leading-relaxed">雑談や対面の偶発的な相談が減り、孤立や情報格差が生まれやすい。意識的にテキストで発信し、定例・1on1を活用して関係性を保つ工夫が必要です。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>4. ネット回線・住環境への先行投資</h3>
              <p className="text-text-light text-sm leading-relaxed">安定した光回線、静かな作業部屋、予備の通信手段は仕事の前提条件。移住先で確保できるかを契約前に確認します。地域コミュニティとの相性も下見を。</p>
            </div>
          </div>
          <p className="text-text-light leading-relaxed mt-6 text-sm">
            こうした実態は求人票に書かれません。<strong>家賃で浮いた分を車・回線・住環境の初期費用に取られないか</strong>を試算し、エージェントにも在籍者のリアルを確認してもらうのが安全です。
          </p>
        </div>
      </section>

      {/* sec7 女性のライフプランとの相性 */}
      <section id="sec7" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">女性のライフプランとの相性（育児・介護）</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              通勤の時間がなくなるため、<strong>保育園の送迎や親の通院の付き添い</strong>の予定は組みやすくなります。実際にどこまで対応できるかは、会社の勤務時間の制度で決まります。
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-2" style={{ color: "#7c3a55" }}>育児との両立</h3>
              <p className="text-sm text-text-light">フレックスタイム制や中抜けの制度があれば、送迎の時間を確保しやすくなります。保育所の空き状況と保育料は自治体ごとに違うため、引っ越す前に市区町村の窓口で確認してください。</p>
            </div>
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-2" style={{ color: "#7c3a55" }}>介護との両立</h3>
              <p className="text-sm text-text-light">実家の近くに住んだまま、離れた地域の会社で働けます。介護休業や介護休暇は在宅勤務でも利用できる制度なので、勤務先での申請方法を確認しておくと、急な通院にも備えられます。</p>
            </div>
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-2" style={{ color: "#7c3a55" }}>ブランクがある場合</h3>
              <p className="text-sm text-text-light">仕事を離れていた期間がある場合は、最近作ったものや学んだ内容を見せられるようにしておくと、離れた場所からの選考でも説明しやすくなります。</p>
            </div>
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-2" style={{ color: "#7c3a55" }}>確認しておきたいこと</h3>
              <p className="text-sm text-text-light">子の体調不良時の中抜けが認められるか、時短×フルリモートの実績、女性・育児中社員の在籍状況。これらは女性特化型エージェントに確認してもらうと確実です。</p>
            </div>
          </div>
        </div>
      </section>

      {/* sec8 エージェント（流用） */}
      <section id="sec8" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">おすすめ転職エージェント</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>IT特化型と女性特化型を併用すると、技術面の条件と働き方の条件を分けて相談できます。紹介できるフルリモート求人の数は時期によって変わるため、面談で確認してください。</p>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-3"><h3 className="text-lg font-bold">レバテックキャリア</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>IT特化型</span></div>
              <p className="text-sm text-text-light">IT・Web業界に特化した転職エージェントです。居住地不問の求人があるか、居住地で賃金が変わるかを面談で確認してください。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-3"><h3 className="text-lg font-bold">Geekly</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>IT特化型</span></div>
              <p className="text-sm text-text-light">IT・Web・ゲーム業界に特化した転職エージェントです。希望する職種で出社のない求人があるかを確認してください。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-3"><h3 className="text-lg font-bold">type女性の転職エージェント</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>女性特化型</span></div>
              <p className="text-sm text-text-light">女性の転職を支援するエージェントです。対応している地域に自分の居住地が含まれるかを、登録前に公式サイトで確認してください。</p>
            </div>
          </div>
          <div className="mt-8 rounded-xl p-6 text-center" style={{ backgroundColor: "#efe3d8", border: "2px solid #7c3a55" }}>
            <p className="font-bold text-lg mb-2">エージェントを比べて選ぶ</p>
            <p className="text-sm text-text-light mb-4">複数登録して、自分に合ったアドバイザーを見つけてください。</p>
            <a href="/ranking/" className="inline-block rounded-full px-8 py-3 text-white font-bold transition-transform hover:scale-105" style={{ backgroundColor: "#c15f47" }}>女性エンジニアにおすすめの転職サイトランキングを見る</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="sec10" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">よくある質問</h2>
          <div className="space-y-4">
            {faqData.mainEntity.map((faq: { name: string; acceptedAnswer: { text: string } }, i: number) => (
              <details key={i} className="group rounded-xl border overflow-hidden" style={{ borderColor: "#d9c7b8" }}>
                <summary className="flex cursor-pointer items-center justify-between px-6 py-4 font-bold hover:bg-gray-50" style={{ color: "#7c3a55" }}>
                  <span className="pr-4">{faq.name}</span>
                  <span className="transition-transform group-open:rotate-180">&#9662;</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-text-light leading-relaxed" style={{ borderTop: "1px solid #d9c7b8" }}>
                  <p className="pt-4">{faq.acceptedAnswer.text}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">地域・リモート関連の記事一覧</h2>
          <div className="grid gap-3 md:grid-cols-2">
            <a href="/articles/tokyo/" className="block rounded-xl border bg-white p-4 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><p className="text-sm font-bold" style={{ color: "#7c3a55" }}>東京の転職ガイド</p></a>
            <a href="/articles/tokyo-women-training/" className="block rounded-xl border bg-white p-4 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><p className="text-sm font-bold" style={{ color: "#7c3a55" }}>東京都の女性ITエンジニア育成事業とは</p></a>
            <a href="/articles/osaka/" className="block rounded-xl border bg-white p-4 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><p className="text-sm font-bold" style={{ color: "#7c3a55" }}>大阪・関西の転職ガイド</p></a>
            <a href="/articles/nagoya/" className="block rounded-xl border bg-white p-4 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><p className="text-sm font-bold" style={{ color: "#7c3a55" }}>名古屋・東海の転職ガイド</p></a>
            <a href="/articles/fukuoka/" className="block rounded-xl border bg-white p-4 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><p className="text-sm font-bold" style={{ color: "#7c3a55" }}>福岡の転職ガイド</p></a>
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">関連記事</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <a href="/articles/remote-jobs/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>リモートワーク求人ガイド</h3><p className="text-sm text-text-light">フルリモート全般の探し方と働き方</p></a>
            <a href="/articles/salary/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>女性エンジニアの年収ガイド</h3><p className="text-sm text-text-light">平均年収と年収アップの方法</p></a>
            <a href="/articles/work-life-balance/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>ワークライフバランスガイド</h3><p className="text-sm text-text-light">育児・介護と両立する働き方</p></a>
            <a href="/articles/freelance/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>フリーランスエンジニアガイド</h3><p className="text-sm text-text-light">地方から東京単価の案件を受ける</p></a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="rounded-2xl p-8 md:p-12" style={{ background: "linear-gradient(135deg, #7c3a55 0%, #7c3a55 100%)" }}>
            <h2 className="text-2xl font-bold text-white mb-4">理想の転職を実現しませんか</h2>
            <p className="text-white/90 mb-6">まずはエージェントに無料相談。地方在住で応募できるフルリモート求人があるかを確認してください。</p>
            <a href="/ranking/" className="inline-block rounded-full px-8 py-4 text-lg font-bold transition-transform hover:scale-105" style={{ backgroundColor: "#c15f47", color: "#ffffff" }}>女性エンジニアにおすすめの転職サイトランキングを見る</a>
          </div>
        </div>
      </section>
    </>
  );
}
