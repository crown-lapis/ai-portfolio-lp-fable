import profile from "@/content/profile.json";
import CTAButton from "./CTAButton";

/** ファーストビュー：透明感のある背景＋「整える」を表すガラスカードのビジュアル */
export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      {/* 背景：淡いグラデーション＋透明な円形オブジェクト */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-frost via-mist to-mist" aria-hidden="true">
        <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-aqua-100/70 blur-3xl" />
        <div className="absolute right-[-10%] top-32 h-96 w-96 rounded-full bg-aqua-200/50 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-lavender/60 blur-3xl" />
        {/* 薄い光のライン */}
        <div className="absolute left-0 top-2/3 h-px w-full rotate-[-4deg] bg-gradient-to-r from-transparent via-aqua-300/60 to-transparent" />
        {/* 透明な円形オブジェクト */}
        <div className="absolute right-[12%] top-24 hidden h-24 w-24 rounded-full border border-white/80 bg-white/20 backdrop-blur-sm md:block" />
        <div className="absolute left-[8%] bottom-24 hidden h-14 w-14 rounded-full border border-aqua-200/70 bg-white/30 backdrop-blur-sm md:block" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-[1.15fr_1fr] md:px-6">
        {/* 左：テキスト */}
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-aqua-200/80 bg-white/60 px-4 py-1.5 text-xs tracking-wide text-aqua-700 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua-500" aria-hidden="true" />
            {profile.title}
          </p>
          <h1 className="font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl md:text-5xl md:leading-snug">
            AIを、
            <br />
            <span className="bg-gradient-to-r from-aqua-700 to-aqua-500 bg-clip-text text-transparent">
              仕事に使える形
            </span>
            へ。
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-ink-soft md:text-base">
            {profile.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton href="#contact">相談する</CTAButton>
            <CTAButton href="#achievements" variant="secondary">
              実績を見る
            </CTAButton>
          </div>
        </div>

        {/* 右：「分ける・頼む・整える」を表す抽象ビジュアル */}
        <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:200ms]" aria-hidden="true">
          <div className="glass relative z-10 p-5">
            <p className="mb-3 text-xs tracking-[0.25em] text-aqua-500">WORKFLOW</p>
            <ul className="space-y-3">
              {[
                { step: "分ける", desc: "仕事をタスクに分解する" },
                { step: "頼む", desc: "AIに任せる部分を渡す" },
                { step: "整える", desc: "自分の言葉に仕上げる" },
              ].map((item, i) => (
                <li
                  key={item.step}
                  className="flex items-center gap-4 rounded-xl border border-white/80 bg-white/60 px-4 py-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-aqua-200 to-aqua-500 font-display text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-ink">{item.step}</p>
                    <p className="text-xs text-ink-soft">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {/* 背面のガラスカード（重なりで奥行き） */}
          <div className="absolute -right-5 -top-5 h-full w-full rounded-2xl border border-white/60 bg-aqua-100/30 backdrop-blur-sm" />
          <div className="absolute -bottom-6 -left-6 h-20 w-20 rounded-full border border-white/70 bg-white/30 backdrop-blur-sm" />
        </div>
      </div>
    </section>
  );
}
