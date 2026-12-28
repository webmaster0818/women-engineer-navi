import type { Metadata } from "next";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "エンジニア面接の逆質問 例文集｜社内SE・SES面談・フェーズ別の聞き方",
  description:
    "エンジニア転職の面接で使える逆質問の例文を、社内SE・SESなどの職種別、技術・チーム・評価・働き方のカテゴリ別、一次/最終/役員のフェーズ別にまとめました。NG例や、産休育休・リモートを角を立てずに確認する聞き方も載せています。",
  alternates: { canonical: "/articles/reverse-questions/" },
  openGraph: { images: ["/og-default.png"],
    title: "エンジニア面接の逆質問 例文集｜社内SE・SES面談・フェーズ別の聞き方",
    description:
      "エンジニア転職の面接で評価される逆質問の例文を、カテゴリ別・フェーズ別で網羅。NG例や女性がキャリア継続を確認する聞き方、準備法まで実例豊富に解説。",
    url: "https://women-engineer.com/articles/reverse-questions/",
    type: "article",
    siteName: "CareeHUB for woman",
    locale: "ja_JP",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "エンジニア面接の逆質問 例文集｜社内SE・SES面談・フェーズ別の聞き方",
  datePublished: "2026-06-10",
  dateModified: "2026-12-20",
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
    "エンジニア転職の面接で評価される逆質問の例文を、カテゴリ別・フェーズ別で網羅。NG例や女性がキャリア継続を確認する聞き方、準備法まで実例豊富に解説。",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://women-engineer.com/articles/reverse-questions/",
  },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "エンジニア面接の逆質問は何個くらい用意すればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "実際に聞くのは2〜3問が目安ですが、用意は5〜7問しておくと安心です。面接の会話の中で答えが出てしまう質問もあるため、技術・チーム・評価・働き方など複数カテゴリから幅広く準備しておくと、状況に応じて差し替えられます。フェーズ（一次・最終・役員）によって相手が答えやすいテーマも変わるので、それぞれ向けに数問ずつストックしておくのが理想です。逆質問は『何かありますか？』と聞かれて沈黙するのが最もマイナスなので、最低でも各面接3問は準備しておいてください。",
      },
    },
    {
      "@type": "Question",
      name: "逆質問で給与や残業・産休育休のことを聞くと印象が悪くなりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "聞き方次第です。給与・残業・休暇など待遇面ばかりを並べると『業務への関心が薄い』と見られがちですが、これらは入社後のミスマッチを防ぐ大切な情報でもあります。コツは、まず技術や業務への関心を示す質問を先に出し、その後に『長く貢献したいので確認させてください』と前置きしてから働き方を尋ねること。さらに『差し支えなければ』『可能であれば』といったクッション言葉を添えると、配慮が伝わり角が立ちません。産休育休やリモートも、待遇要求ではなく『長期就業の意欲』の文脈で聞けばマイナスにはなりません。",
      },
    },
    {
      "@type": "Question",
      name: "技術面接（一次）と役員・最終面接で逆質問は変えるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "変えるべきです。相手の立場によって答えられる範囲が違うためです。現場のエンジニアや技術面接官には、技術スタック・開発体制・CI/CD・コードレビュー・オンボーディングなど具体的で実務的な質問が刺さります。最終・役員面接では、相手は経営や事業全体を見ているため、事業の方向性・今後注力する領域・組織が目指す姿・エンジニア組織への投資方針といった抽象度の高い質問が適切です。同じ質問を全フェーズで使い回すと『相手を見ていない』印象になるので、面接官の役割に合わせて質問のレイヤーを上げていってください。",
      },
    },
    {
      "@type": "Question",
      name: "女性として、ライフイベントとの両立を面接で確認しても大丈夫ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "問題ありません。むしろ入社後のギャップを防ぐために確認しておくべき項目です。ポイントは『辞めないか不安』ではなく『長く働きたいから知りたい』という前向きな姿勢で聞くこと。たとえば『長期的に技術者として貢献したいと考えています。産休育休からの復帰実績や、時短勤務で活躍されている方の事例があれば伺えますか』のように、貢献意欲とセットで質問すると好印象です。実績の数字や復帰後のポジション、リモートの運用実態などは、面接で聞きにくければ女性のキャリアに詳しい転職エージェント経由で確認するのも有効です。",
      },
    },
    {
      "@type": "Question",
      name: "逆質問が思いつかないときや、聞きたいことがもうない場合はどうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "『特にありません』はできるだけ避けてください。面接での会話を踏まえて『先ほど伺った◯◯について、もう少し詳しく教えていただけますか』と深掘りするのが自然で好印象です。それも難しい場合は、入社後を見据えた質問が無難で評価されやすい傾向があります。たとえば『入社までに勉強しておくと役立つ技術や領域はありますか』『活躍されている方に共通する特徴はありますか』など。これらは意欲が伝わるうえ、どの企業・どのフェーズでも使える汎用ストックになるので、最後の一手として常に1つ持っておくと安心です。",
      },
    },
    {
      "@type": "Question",
      name: "カジュアル面談の逆質問と、本選考の面接の逆質問は変えるべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "変えると効果的です。カジュアル面談は合否のつかない相互理解の場なので、志望動機を作り込むより『求人票に出ない実態』を掘り下げる質問が向いています。現場エンジニアが相手になることも多いため、開発体制・1日の流れ・チームの雰囲気・働き方の実態など、応募するかどうかを判断するための情報を遠慮なく聞いてよい場です。一方、本選考の面接では『調べたうえで、この会社で活躍する自分をイメージしている』ことが伝わる質問——つまり逆質問そのものが自己PRになる聞き方が求められます。カジュアル面談全体の進め方は専用ガイドで、フェーズ別の逆質問の作り分けは本記事で確認するのがおすすめです。",
      },
    },
    {
      "@type": "Question",
      name: "女性エンジニアとして、長く働けるチームかどうかは逆質問でどう見極めますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "制度の有無だけでなく『運用の実態』を引き出す質問が有効です。たとえば残業や繁忙期・オンコールの実際、コードレビューや相談のしやすさ（心理的安全性）、属人化していないか、産休育休からの復帰後にポジションや評価がどうなったかなど、チーム体制の持続可能性に踏み込む質問です。『長く技術者として貢献したいので』と前置きし、制度ではなく事例（実際に活躍している人の働き方）を尋ねると、答え方の具体性から実態が読み取れます。言葉を濁したり抽象論に終始したりする場合は、入社後のギャップにご注意ください。",
      },
    },
    {
      "@type": "Question",
      name: "社内SEの面接では、どんな逆質問をすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "担当する範囲（企画・開発と問い合わせ対応の割合）、内製と外注の割合、情報システム部門の人数、夜間や休日の対応の4点を確認してください。社内SEは会社によって仕事の中身が大きく違うため、この4点を聞くと入社後の働き方を具体的に想像できます。聞く順番は、仕事内容を先に、夜間や休日の対応を後にすると自然です。",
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
              { label: "面接の逆質問ガイド" },
            ]}
          />
          <div className="mt-4">
            <span
              className="inline-block rounded-full px-4 py-1 text-sm font-bold text-white"
              style={{ backgroundColor: "#7c3a55" }}
            >
              選考対策ガイド
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
              エンジニア面接の逆質問 例文集
              <span className="block text-lg font-medium text-text-light mt-2 md:text-xl">
                社内SE・SES面談・フェーズ別の聞き方とNG例
              </span>
            </h1>
            <p className="mt-4 text-text-light">最終更新: 2026年12月20日</p>
          </div>
        </div>
      </section>

      {/* 目次 */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8", backgroundColor: "#f0e7dd" }}>
            <h2 className="text-lg font-bold mb-4">目次</h2>
            <ol className="space-y-2 text-sm">
              <li><a href="#sec1" className="hover:underline" style={{ color: "#7c3a55" }}>1. 逆質問とは？なぜ合否を左右するのか</a></li>
              <li><a href="#sec2" className="hover:underline" style={{ color: "#7c3a55" }}>2. 好印象な逆質問例（カテゴリ別）</a></li>
              <li><a href="#sec3" className="hover:underline" style={{ color: "#7c3a55" }}>3. フェーズ別の逆質問（一次・最終・役員）</a></li>
              <li><a href="#sec4" className="hover:underline" style={{ color: "#7c3a55" }}>4. やってはいけないNG逆質問</a></li>
              <li><a href="#sec5" className="hover:underline" style={{ color: "#7c3a55" }}>5. 女性がキャリア継続を角を立てず確認する聞き方</a></li>
              <li><a href="#sec-casual" className="hover:underline" style={{ color: "#7c3a55" }}>6. カジュアル面談での逆質問（本選考との違い）</a></li>
              <li><a href="#sec-team" className="hover:underline" style={{ color: "#7c3a55" }}>7. 働き方・チーム体制を見極める逆質問</a></li>
              <li><a href="#sec-type" className="hover:underline" style={{ color: "#7c3a55" }}>8. 職種別の逆質問（社内SE・SES）</a></li>
              <li><a href="#sec6" className="hover:underline" style={{ color: "#7c3a55" }}>9. 逆質問の準備法（5STEP）</a></li>
              <li><a href="#sec7" className="hover:underline" style={{ color: "#7c3a55" }}>10. 終わり方・締めのひと言</a></li>
              <li><a href="#sec8" className="hover:underline" style={{ color: "#7c3a55" }}>11. おすすめ転職エージェント</a></li>
              <li><a href="#sec9" className="hover:underline" style={{ color: "#7c3a55" }}>12. よくある質問</a></li>
            </ol>
          </div>
        </div>
      </section>

      {/* sec1 逆質問とは */}
      <section id="sec1" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">逆質問とは？なぜ合否を左右するのか</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              逆質問とは、面接の終盤に面接官から「何か質問はありますか？」と聞かれたときに、応募者側から投げかける質問のことです。一見おまけのようですが、エンジニア面接ではここが評価の対象になっており、答え方次第で印象が大きく変わります。実際、ほぼすべての面接で聞かれるパートでありながら、「特にありません」で終えてしまう人も多く、ここで差がつきます。
            </p>
            <p>
              面接官が逆質問を通して見ているのは、主に「志望度の高さ」「業務・技術への理解と意欲」「自社とのカルチャーフィット」「一緒に働くイメージが持てるか」の4点です。良い逆質問は、それ自体が「この人はうちの開発をちゃんとイメージできている」という自己PRになります。
            </p>
          </div>
          <div className="rounded-xl border p-6 mt-6" style={{ borderColor: "#d9c7b8" }}>
            <h3 className="text-lg font-bold mb-4" style={{ color: "#7c3a55" }}>面接官が逆質問で評価している4つのこと</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-1 font-bold">&#10003;</span><span><strong>志望度</strong>：本気で入社を考えているか。調べ込んだうえでの質問か</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-1 font-bold">&#10003;</span><span><strong>業務・技術理解</strong>：開発の実態を具体的にイメージできているか</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-1 font-bold">&#10003;</span><span><strong>カルチャーフィット</strong>：チームの価値観や働き方に合いそうか</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-1 font-bold">&#10003;</span><span><strong>就業の継続性</strong>：長く働く意思があるか、入社後に活躍する姿が描けるか</span></li>
            </ul>
          </div>
          <div className="rounded-xl p-5 mt-6" style={{ backgroundColor: "#efe3d8" }}>
            <p className="text-sm text-text-light leading-relaxed">
              <strong style={{ color: "#7c3a55" }}>POINT</strong>　逆質問は「企業を審査する」だけの場ではありません。質問内容を通じて「あなたがどんなエンジニアか」を伝える、最後の自己PRの時間だと考えると質が上がります。
            </p>
          </div>
        </div>
      </section>

      {/* sec2 好印象な逆質問例（カテゴリ別） */}
      <section id="sec2" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">好印象な逆質問例（カテゴリ別）</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>
              評価される逆質問は、「技術」「チーム」「評価・成長」「働き方」「女性のキャリア継続」のテーマに分けて準備すると整理しやすくなります。以下、それぞれそのまま使える例文を挙げます。会話の流れに合わせて言葉を足し引きして使ってください。
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-4"><h3 className="text-lg font-bold" style={{ color: "#7c3a55" }}>① 技術・開発体制について</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>意欲が伝わる</span></div>
              <ul className="space-y-3 text-sm text-text-light">
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「現在のメインの技術スタックと、今後の技術選定の方針について教えていただけますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「コードレビューやテストはどのような運用になっていますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「CI/CDや開発環境の自動化はどの程度進んでいますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「技術的負債に対して、チームではどのように向き合っていますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「新しい技術の導入は、どのような流れで意思決定されていますか？」</span></li>
              </ul>
              <p className="text-xs text-text-light mt-4 leading-relaxed">技術的負債や品質への質問は「長期目線で良いものを作りたい人」という印象につながり、評価されやすいテーマです。</p>
            </div>

            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-4"><h3 className="text-lg font-bold" style={{ color: "#7c3a55" }}>② チーム・働き方の実態について</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>カルチャー確認</span></div>
              <ul className="space-y-3 text-sm text-text-light">
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「配属予定チームの構成（人数・役割）や、1日の業務の流れを教えていただけますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「チーム内でのコミュニケーションは、どのようなツールや頻度で行われていますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「入社後のオンボーディングや、キャッチアップの体制について伺えますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「開発はチームでの協業が中心ですか、それとも個人で完結する形が多いですか？」</span></li>
              </ul>
            </div>

            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-4"><h3 className="text-lg font-bold" style={{ color: "#7c3a55" }}>③ 評価制度・成長について</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>成長意欲</span></div>
              <ul className="space-y-3 text-sm text-text-light">
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「エンジニアの評価は、どのような基準・サイクルで行われていますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「技術を深める道と、マネジメントに進む道、両方のキャリアパスは用意されていますか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「活躍されているエンジニアの方に共通する特徴があれば教えてください。」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「勉強会や書籍・カンファレンス参加など、学習を支援する制度はありますか？」</span></li>
              </ul>
            </div>

            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-4"><h3 className="text-lg font-bold" style={{ color: "#7c3a55" }}>④ 入社後を見据えた質問（汎用ストック）</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>どこでも使える</span></div>
              <ul className="space-y-3 text-sm text-text-light">
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「入社までに勉強しておくと役立つ技術や領域があれば教えてください。」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「入社後、最初の3か月で期待される役割やゴールはどのようなものですか？」</span></li>
                <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「先ほど伺った◯◯について、もう少し具体的にお聞きしてもよろしいですか？」</span></li>
              </ul>
              <p className="text-xs text-text-light mt-4 leading-relaxed">これらは意欲が伝わり、どの企業・どのフェーズでも使える便利な質問です。「思いつかない時の最後の一手」として常に1つ持っておいてください。</p>
            </div>
          </div>
        </div>
      </section>

      {/* sec3 フェーズ別 */}
      <section id="sec3" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">フェーズ別の逆質問（一次・最終・役員）</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>
              面接が進むほど、相手の立場と「答えられる範囲」が変わります。現場のエンジニアには具体的・実務的に、役員には経営や事業の視点で——というように、<strong>段階が上がるほど質問の抽象度を上げる</strong>のが鉄則です。同じ質問を全フェーズで使い回すと「相手を見ていない」印象になります。
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#efe3d8" }}>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>フェーズ</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>主な相手</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>聞くべきテーマ</th>
                </tr>
              </thead>
              <tbody className="text-text-light">
                <tr>
                  <td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>一次（人事・現場）</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>人事・現場エンジニア</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>技術スタック・開発体制・チーム構成・1日の業務の流れなど具体的な実務</td>
                </tr>
                <tr style={{ backgroundColor: "#f0e7dd" }}>
                  <td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>二次（マネージャー）</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>開発リーダー・部門長</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>評価制度・キャリアパス・チームの目標・育成方針</td>
                </tr>
                <tr>
                  <td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>最終・役員</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>役員・社長・CTO</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>事業の方向性・組織が目指す姿・今後注力する領域・長期就業のビジョン</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-6 md:grid-cols-1 mt-8">
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>一次面接（人事・現場）で使える例</h3>
              <ul className="space-y-2 text-sm text-text-light">
                <li>・「配属予定のチームでは、どんな技術スタックで開発されていますか？」</li>
                <li>・「入社後のオンボーディングはどのような流れになっていますか？」</li>
                <li>・「現場で今いちばん課題に感じている開発テーマは何でしょうか？」</li>
              </ul>
            </div>
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>二次面接（マネージャー）で使える例</h3>
              <ul className="space-y-2 text-sm text-text-light">
                <li>・「エンジニアの評価はどのような観点で行われ、どう昇給・昇格に反映されますか？」</li>
                <li>・「チームとして、これから半年〜1年で達成したい目標は何ですか？」</li>
                <li>・「メンバーの成長のために、マネージャーとして意識されていることはありますか？」</li>
              </ul>
            </div>
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>最終・役員面接で使える例</h3>
              <ul className="space-y-2 text-sm text-text-light">
                <li>・「今後3〜5年で、エンジニア組織をどのような姿にしていきたいとお考えですか？」</li>
                <li>・「事業として、これから最も注力していきたい領域はどこでしょうか？」</li>
                <li>・「長く技術者として貢献したいと考えています。御社で長く活躍されている方の共通点があれば伺えますか？」</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* sec4 NG逆質問 */}
      <section id="sec4" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">やってはいけないNG逆質問</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>
              良かれと思った質問が、逆に印象を下げてしまうこともあります。NGになりやすいのは次の4タイプ。「聞きたいこと」より先に「これは避けるべきか」をチェックしておいてください。
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#c15f47" }}>✕ 調べればわかる質問</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">求人票や採用サイトに載っている内容を聞くと「事前に調べていない＝志望度が低い」と見られます。</p>
              <p className="text-xs text-text-light">NG例：「事業内容を教えてください」「設立は何年ですか？」</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#c15f47" }}>✕ 待遇・休みばかりの質問</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">残業・有給・給与だけを並べると「業務以外にしか関心がない」印象に。聞くなら業務系の質問の後に、文脈を添えて。</p>
              <p className="text-xs text-text-light">NG例：「残業は多いですか？」「有給は取りやすいですか？」を真っ先に聞く</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#c15f47" }}>✕ すでに話に出た内容の質問</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">面接中に説明済みのことを聞くと「話を聞いていなかった」と受け取られます。会話のメモを取り、深掘りに切り替えてください。</p>
              <p className="text-xs text-text-light">対策：「先ほどの◯◯について、さらに伺うと…」と接続する</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#c15f47" }}>✕ 相手が答えにくい・失礼な質問</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">他社批判や、相手の役職で答えられないことを聞くのは逆効果。役員に現場の細かい運用を聞くなどはミスマッチです。</p>
              <p className="text-xs text-text-light">NG例：「競合のA社と比べて劣っている点は？」</p>
            </div>
          </div>
          <div className="rounded-xl p-5 mt-6 bg-white border" style={{ borderColor: "#c15f47" }}>
            <p className="text-sm text-text-light leading-relaxed">
              <strong style={{ color: "#c15f47" }}>最大のNGは「特にありません」</strong>　質問ゼロは志望度が低いと見なされる最も避けたいパターンです。どうしても出ない時は、入社後を見据えた汎用質問（②章④）を1つ用意しておいてください。
            </p>
          </div>
        </div>
      </section>

      {/* sec5 女性がキャリア継続を確認する聞き方 */}
      <section id="sec5" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">女性がキャリア継続を角を立てず確認する聞き方</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              産休育休・時短・リモートなど、長く働くうえで欠かせない情報は、入社後のミスマッチを防ぐためにも確認しておきたいところです。大切なのは聞く<strong>順番</strong>と<strong>前置き</strong>。「辞めないか不安だから」ではなく「長く貢献したいから知りたい」という姿勢で、技術・業務の質問を済ませた後に切り出すのがコツです。
            </p>
          </div>

          <div className="rounded-xl border p-6 mt-6" style={{ borderColor: "#d9c7b8", backgroundColor: "#f0e7dd" }}>
            <h3 className="text-lg font-bold mb-4" style={{ color: "#7c3a55" }}>角を立てない3つのコツ</h3>
            <ul className="space-y-3 text-sm text-text-light">
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5 font-bold">1.</span><span><strong>貢献意欲とセットにする</strong>：「長く技術者として貢献したいので」を前置きに添える</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5 font-bold">2.</span><span><strong>クッション言葉を使う</strong>：「差し支えなければ」「可能であれば」で配慮を伝える</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5 font-bold">3.</span><span><strong>制度より実績を聞く</strong>：「制度はありますか」ではなく「取得・活躍の事例」を尋ねると実態がわかる</span></li>
            </ul>
          </div>

          <div className="space-y-5 mt-8">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#7c3a55" }}>産休・育休からの復帰について</h3>
              <p className="text-sm text-text-light leading-relaxed">「長期的に技術者として貢献したいと考えています。<strong>差し支えなければ</strong>、産休・育休から復帰されて活躍されている方の事例や、復帰率について伺えますか？」</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#7c3a55" }}>時短勤務・両立について</h3>
              <p className="text-sm text-text-light leading-relaxed">「将来的にライフイベントを迎えても長く開発を続けたいと考えています。時短勤務をされながら活躍されているエンジニアの方は、どのような働き方をされていますか？」</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#7c3a55" }}>リモート・フレックスの実態について</h3>
              <p className="text-sm text-text-light leading-relaxed">「腰を据えて成果で貢献していきたいと考えています。<strong>可能であれば</strong>、リモートやフレックスが実際にどの程度活用されているか、運用の実態を教えていただけますか？」</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-3" style={{ color: "#7c3a55" }}>女性エンジニアの活躍・ロールモデルについて</h3>
              <p className="text-sm text-text-light leading-relaxed">「長くキャリアを築きたいと考えています。御社で長く活躍されている女性エンジニアの方や、ロールモデルとなる方はいらっしゃいますか？」</p>
            </div>
          </div>

          <div className="rounded-xl p-5 mt-6" style={{ backgroundColor: "#efe3d8" }}>
            <p className="text-sm text-text-light leading-relaxed">
              <strong style={{ color: "#7c3a55" }}>面接で聞きにくいときは</strong>　復帰率の数字や女性管理職比率、リモートの本当の運用実態など、本人には聞きづらい情報は、女性のキャリアに詳しい転職エージェント経由で確認するのが確実です。求人票に出ない実態を代わりに引き出してもらえます。
            </p>
          </div>
          <div className="rounded-xl border p-5 mt-4 bg-white" style={{ borderColor: "#7c3a55" }}>
            <p className="text-sm text-text-light leading-relaxed">
              <strong style={{ color: "#7c3a55" }}>聞き方文例と事前リサーチをさらに詳しく</strong>　産休育休・残業実態・女性比率など「聞きにくいこと」の聞き方文例と、面接の前に厚労省の公式データベースで企業の実態を調べておく方法は、<a href="/articles/company-check-guide/" className="underline" style={{ color: "#7c3a55" }}>働きやすい企業の見極め方・実務編</a>で詳しく解説しています。
            </p>
          </div>
        </div>
      </section>

      {/* sec-casual カジュアル面談での逆質問 */}
      <section id="sec-casual" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">カジュアル面談での逆質問（本選考との違い）</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              一次・最終だけでなく、選考の前段に置かれることが増えた<strong>カジュアル面談</strong>でも逆質問は主役です。カジュアル面談は原則<strong>合否がつかない相互理解の場</strong>で、面談時間の半分ほどが質疑応答にあてられることも多いため、質問の質と量がそのまま面談の成否を左右します。本選考の面接とはねらいが違うので、逆質問も作り分けてください。
            </p>
          </div>
          <div className="overflow-x-auto mt-6">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr style={{ backgroundColor: "#efe3d8" }}>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>観点</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>カジュアル面談の逆質問</th>
                  <th className="border px-4 py-3 text-left" style={{ borderColor: "#d9c7b8" }}>本選考（面接）の逆質問</th>
                </tr>
              </thead>
              <tbody className="text-text-light">
                <tr>
                  <td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>ねらい</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>求人票に出ない実態の確認・応募判断</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>志望度と理解度のアピール（自己PR）</td>
                </tr>
                <tr style={{ backgroundColor: "#f0e7dd" }}>
                  <td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>相手</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>現場エンジニア・人事が多い</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>面接官・マネージャー・役員</td>
                </tr>
                <tr>
                  <td className="border px-4 py-3 font-bold" style={{ borderColor: "#d9c7b8" }}>聞き方</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>働き方・待遇も前向きな関心とセットで確認可</td>
                  <td className="border px-4 py-3" style={{ borderColor: "#d9c7b8" }}>業務系の質問を主に。待遇はクッション言葉を添えて</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="rounded-xl border bg-white p-6 mt-6" style={{ borderColor: "#d9c7b8" }}>
            <h3 className="text-lg font-bold mb-3" style={{ color: "#7c3a55" }}>カジュアル面談で聞きやすい逆質問の例</h3>
            <ul className="space-y-2 text-sm text-text-light">
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「配属予定チームの1日の流れや、実際の開発の進め方を教えていただけますか？」</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「入社後に活躍されている方は、どんなバックグラウンドの方が多いですか？」</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「率直に、いま現場でいちばん課題に感じている点はどこでしょうか？」</span></li>
              <li className="flex items-start gap-2"><span style={{ color: "#7c3a55" }} className="mt-0.5">▶</span><span>「長く働きたいと考えています。リモートや時短が実際にどの程度活用されているか、運用の実態を伺えますか？」</span></li>
            </ul>
          </div>
          <div className="rounded-xl p-5 mt-6" style={{ backgroundColor: "#efe3d8" }}>
            <p className="text-sm text-text-light leading-relaxed">
              <strong style={{ color: "#7c3a55" }}>役割の使い分け</strong>　本ページは<strong>「逆質問そのもの」に特化</strong>したフェーズ別の例文集です。カジュアル面談の<strong>全体の進め方・服装・当日の流れ・面談後の見極め</strong>までまとめて知りたい場合は、<a href="/articles/casual-interview/" className="underline" style={{ color: "#7c3a55" }}>カジュアル面談の対策ガイド</a>をあわせてご覧ください。選考フロー全体は<a href="/articles/interview-guide/" className="underline" style={{ color: "#7c3a55" }}>エンジニア面接ガイド</a>で確認できます。
            </p>
          </div>
        </div>
      </section>

      {/* sec-team 働き方・チーム体制を見極める逆質問 */}
      <section id="sec-team" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">働き方・チーム体制を見極める逆質問</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              長く働けるかどうかは、制度の有無よりも<strong>チーム体制の持続可能性</strong>で決まります。制度が整っていても、属人化が激しく特定の人に負荷が集中していたり、相談しづらい雰囲気だったりすると、ライフイベントを経て働き続けるのは難しくなります。ここでは女性エンジニアが<strong>「入社後に無理なく貢献し続けられるか」を見極めるための逆質問</strong>を、見るべきシグナルとセットで紹介します。
            </p>
          </div>

          <div className="space-y-5 mt-8">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>働き方の持続可能性（残業・繁忙期・オンコール）</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">「繁忙期の働き方や、リリース前後の残業はどのくらいになりますか？ オンコール（緊急対応）の当番はどう回していますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>見るシグナル：</strong>平均だけでなくピーク時を具体的に答えられるか。当番が一部の人に偏っていないか。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>属人化とバックアップ体制</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">「担当者が休んでも業務が回るよう、ドキュメントや引き継ぎの仕組みはどのように整えていますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>見るシグナル：</strong>急な休みや時短でも回る体制か。属人化が放置されていないか（＝復帰後も働きやすいか）。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>相談のしやすさ（心理的安全性）</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">「コードレビューや、わからないことを質問するときの雰囲気はどんな感じですか？ 未経験の領域を任される際のフォロー体制は？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>見るシグナル：</strong>レビューが詰問でなく学びの場になっているか。質問を歓迎する文化か。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>ライフイベント後の評価・キャリア</h3>
              <p className="text-sm text-text-light leading-relaxed mb-2">「長く技術者として貢献したいと考えています。時短勤務や復帰後も、評価やキャリアアップの機会は変わらず得られますか？ 実際に活躍されている方の事例があれば伺えますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>見るシグナル：</strong>制度の説明ではなく具体的な事例で答えられるか。時短＝評価が下がる運用になっていないか。</p>
            </div>
          </div>

          <div className="rounded-xl p-5 mt-6" style={{ backgroundColor: "#efe3d8" }}>
            <p className="text-sm text-text-light leading-relaxed">
              <strong style={{ color: "#7c3a55" }}>答え方から実態を読む</strong>　これらは「制度がありますか」ではなく<strong>「実際どうか」を事例で尋ねる</strong>のがコツです。スラスラと具体例を挙げられる企業は運用が根づいている可能性が高く、言葉を濁す・抽象論に終始する場合は入社後のギャップに注意。数字（復帰率・女性管理職比率）など本人に聞きづらい情報は、<a href="/articles/women-friendly-companies/" className="underline" style={{ color: "#7c3a55" }}>女性が働きやすいIT企業の選び方</a>の視点や、女性のキャリアに詳しい転職エージェントの活用で裏取りすると確実です。自分に合う企業やエージェントの当たりをつけたいときは、<a href="/diagnosis/" className="underline" style={{ color: "#7c3a55" }}>無料のエージェント診断</a>も役立ちます。
            </p>
          </div>
        </div>
      </section>

      {/* sec-type 職種別の逆質問 */}
      <section id="sec-type" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">職種別の逆質問（社内SE・SES）</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              社内SEとSESは、同じエンジニア職でも会社によって仕事の中身が大きく変わります。求人票だけでは分からない部分を、面接や面談で確認してください。
            </p>
          </div>

          <h3 className="text-xl font-bold mt-8 mb-4" style={{ color: "#7c3a55" }}>社内SEの面接で使える逆質問</h3>
          <p className="text-sm text-text-light leading-relaxed mb-4">
            社内SEは、企画や開発を担う会社もあれば、問い合わせ対応や機器の管理が中心の会社もあります。最初に仕事の範囲を確かめると、入社後の食い違いを減らせます。
          </p>
          <div className="space-y-5">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>担当する範囲</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「入社後に担当するのは、社内システムの企画・開発と、日々の問い合わせ対応では、どちらの割合が大きいですか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>企画や開発に関われるのか、ヘルプデスクや運用が中心なのか。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>内製と外注の割合</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「システム開発は、社内で作るものと外部の会社に依頼するものを、どのように分けていますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>自分で手を動かす仕事か、外部の会社を管理する仕事か。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>情報システム部門の人数と体制</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「情報システム部門は何名で、どのように役割を分けていますか？ お休みの日の対応は、どなたが引き継ぎますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>一人に業務が集中していないか。休暇や時短勤務を取りやすい体制か。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>夜間・休日の対応</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「システムの切り替えや障害の対応で、夜間や休日に作業する頻度はどのくらいですか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>休日出勤や呼び出しの実態。代わりの休みが取れているか。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>いま進めている課題</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「現在、社内の業務で優先的に改善したいと考えているシステムはどれですか？ 入社した場合、どの部分から関わることになりますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>入社後の最初の仕事。会社がITにどのくらい力を入れているか。</p>
            </div>
          </div>
          <p className="text-sm text-text-light leading-relaxed mt-4">
            社内SEの仕事内容や年収は<a href="/articles/internal-se/" className="underline" style={{ color: "#7c3a55" }}>社内SEの解説記事</a>にまとめています。
          </p>

          <h3 className="text-xl font-bold mt-10 mb-4" style={{ color: "#7c3a55" }}>SESの面談で使える逆質問</h3>
          <p className="text-sm text-text-light leading-relaxed mb-4">
            SESでは、雇われる会社と実際に働く場所が別になることが多くあります。会社の制度に加えて、案件ごとの実態を聞いてください。
          </p>
          <div className="space-y-5">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>案件の決まり方</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「案件を決めるとき、本人の希望はどの段階で確認していただけますか？ 希望と合わない場合は、お断りすることもできますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>希望が反映される仕組みがあるか。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>案件と案件の間</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「案件が終わって次が決まるまでの期間は、どのような業務をしますか？ その間の給与の扱いも教えていただけますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>待機中の給与と過ごし方。就業規則や雇用契約書でも同じ内容を確認します。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>働く場所とリモート</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「いま稼働している案件のうち、リモートで働いている方はどのくらいいらっしゃいますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>会社の制度ではなく、案件ごとの実態。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>評価とフォロー</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「常駐先での仕事ぶりは、どなたが、どのように評価しますか？ 上司の方と話す機会は月に何回くらいありますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>離れた場所で働いていても評価や相談の機会があるか。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <h4 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>産休・育休からの復帰</h4>
              <p className="text-sm text-text-light leading-relaxed mb-2">「産休や育休から復帰された方は、復帰後どのような案件で働いていらっしゃいますか？」</p>
              <p className="text-xs text-text-light leading-relaxed"><strong>答えから分かること：</strong>時短勤務で入れる案件があるか。復帰の実例があるか。</p>
            </div>
          </div>
          <p className="text-sm text-text-light leading-relaxed mt-4">
            契約の仕組みや求人票の見分け方は<a href="/articles/ses-vs-jisha/" className="underline" style={{ color: "#7c3a55" }}>SESと自社開発の違い</a>で説明しています。
          </p>
          <p className="text-xs text-text-light leading-relaxed mt-4">
            ※質問例は編集部が作成したものです。質問の内容が合否に与える影響を保証するものではありません。
          </p>
        </div>
      </section>

      {/* sec6 準備法 STEP */}
      <section id="sec6" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">逆質問の準備法（5STEP）</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>実際に聞くのは2〜3問でも、用意は<strong>5〜7問</strong>。会話の中で答えが出てしまっても差し替えられるよう、複数カテゴリ・複数フェーズ分をストックしておくと安心です。次の順序で準備してください。</p>
          </div>
          <div className="space-y-4">
            {[
              ["STEP1", "企業研究で「調べてわかること」を潰す", "採用サイト・求人票・技術ブログ・登壇資料に目を通し、調べればわかる質問は除外。そのうえで『もっと知りたくなった点』を質問の種にします。"],
              ["STEP2", "カテゴリ別に質問をリストアップ", "技術／チーム／評価・成長／働き方／キャリア継続の5テーマから、各1〜2問ずつ書き出します。偏りがなくなり、状況に応じて選べます。"],
              ["STEP3", "フェーズ別に振り分ける", "現場には具体的な実務、役員には事業・組織の視点——と、どの面接で誰に聞くかを割り当て。抽象度を相手に合わせます。"],
              ["STEP4", "『なぜ聞くのか』を添える形にする", "質問に意図（貢献意欲・長期就業など）を添えると、ただの確認が自己PRに変わります。待遇系はクッション言葉も準備。"],
              ["STEP5", "面接中はメモを取り、深掘りに備える", "会話で出た話題は最良の質問の素。『先ほどの◯◯について』と深掘りできるよう、聞きながらキーワードをメモします。"],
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

      {/* sec7 終わり方 */}
      <section id="sec7" className="py-10">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">終わり方・締めのひと言</h2>
          <div className="space-y-4 text-text-light leading-relaxed">
            <p>
              逆質問は終わり方でも印象が変わります。質問が一通り済んだら、回答へのお礼と入社意欲を簡潔に添えて締めると、好印象のまま面接を終えられます。だらだら質問を続けるより、潔く感謝で締めるほうがスマートです。
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>質問がもう無いとき</h3>
              <p className="text-sm text-text-light leading-relaxed">「丁寧にお答えいただきありがとうございました。疑問に思っていた点がクリアになり、より一層入社したいという気持ちが強まりました。」</p>
            </div>
            <div className="rounded-xl border p-6" style={{ borderColor: "#d9c7b8" }}>
              <h3 className="text-base font-bold mb-2" style={{ color: "#7c3a55" }}>意欲を添えて締めるとき</h3>
              <p className="text-sm text-text-light leading-relaxed">「お話を伺い、◯◯の領域で自分の経験を活かして貢献できそうだと感じました。本日はありがとうございました。」</p>
            </div>
          </div>
        </div>
      </section>

      {/* sec8 エージェント */}
      <section id="sec8" className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">おすすめ転職エージェント</h2>
          <div className="space-y-4 text-text-light leading-relaxed mb-6">
            <p>逆質問の精度を上げるには、その企業の開発体制や女性の働き方の実態を事前に知っておくことが近道です。IT特化型と女性特化型のエージェントを併用すると、面接で聞きにくい情報も補えます。</p>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-3"><h3 className="text-lg font-bold">レバテックキャリア</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>IT特化型</span></div>
              <p className="text-sm text-text-light">IT・Web業界に特化し、企業の技術スタックや開発体制に精通したアドバイザーが在籍。逆質問のネタになる「現場のリアル」を事前に共有してくれるため、面接対策に強みがあります。担当者の希望が出せるかどうかは、登録前に公式サイトで確認してください。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-3"><h3 className="text-lg font-bold">Geekly</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>IT特化型</span></div>
              <p className="text-sm text-text-light">IT・Web・ゲーム業界に強く、面接ごとの傾向や過去の質問例の情報が豊富。フェーズ別にどんな逆質問が刺さるかまで踏み込んだアドバイスがもらえ、年収交渉力にも定評があります。</p>
            </div>
            <div className="rounded-xl border bg-white p-6" style={{ borderColor: "#d9c7b8" }}>
              <div className="flex items-center gap-3 mb-3"><h3 className="text-lg font-bold">type女性の転職エージェント</h3><span className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white" style={{ backgroundColor: "#7c3a55" }}>女性特化型</span></div>
              <p className="text-sm text-text-light">産休育休の取得・復帰実績やリモートの運用実態など、面接で聞きにくい情報を代わりに確認してくれます。女性のキャリア継続に配慮した求人を中心に、安心して長く働ける企業を絞り込めます。</p>
            </div>
          </div>
          <div className="mt-8 rounded-xl p-6 text-center" style={{ backgroundColor: "#efe3d8", border: "2px solid #7c3a55" }}>
            <p className="font-bold text-lg mb-2">面接対策はエージェント活用が近道</p>
            <p className="text-sm text-text-light mb-4">複数登録して、逆質問のネタになる企業情報を集めてください。</p>
            <a href="/ranking/" className="inline-block rounded-full px-8 py-3 text-white font-bold transition-transform hover:scale-105" style={{ backgroundColor: "#c15f47" }}>女性エンジニアにおすすめの転職サイトランキングを見る</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="sec9" className="py-10">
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

      {/* 関連記事 */}
      <section className="py-10" style={{ backgroundColor: "#f0e7dd" }}>
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold mb-6">関連記事</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <a href="/articles/interview-guide/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>エンジニア転職の面接対策ガイド</h3><p className="text-sm text-text-light">よく聞かれる質問と答え方の基本</p></a>
            <a href="/articles/casual-interview/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>カジュアル面談の進め方</h3><p className="text-sm text-text-light">選考前の情報収集で差をつける</p></a>
            <a href="/articles/technical-interview/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>技術面接の対策ガイド</h3><p className="text-sm text-text-light">技術質問への備え方を解説</p></a>
            <a href="/articles/women-friendly-companies/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>女性が働きやすいIT企業の選び方</h3><p className="text-sm text-text-light">長く働ける会社を見極める</p></a>
            <a href="/articles/company-check-guide/" className="block rounded-xl border bg-white p-5 transition-shadow hover:shadow-md" style={{ borderColor: "#d9c7b8" }}><h3 className="font-bold mb-1" style={{ color: "#7c3a55" }}>働きやすい企業の見極め方・実務編</h3><p className="text-sm text-text-light">公式データベースの使い方と聞き方文例</p></a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="rounded-2xl p-8 md:p-12" style={{ background: "linear-gradient(135deg, #7c3a55 0%, #7c3a55 100%)" }}>
            <h2 className="text-2xl font-bold text-white mb-4">理想の転職を実現しませんか</h2>
            <p className="text-white/90 mb-6">まずはエージェントに無料相談。面接対策から逆質問の準備まで、あなたに合ったサポートを受けられます。</p>
            <a href="/ranking/" className="inline-block rounded-full px-8 py-4 text-lg font-bold transition-transform hover:scale-105" style={{ backgroundColor: "#c15f47", color: "#ffffff" }}>女性エンジニアにおすすめの転職サイトランキングを見る</a>
          </div>
        </div>
      </section>
    </>
  );
}
