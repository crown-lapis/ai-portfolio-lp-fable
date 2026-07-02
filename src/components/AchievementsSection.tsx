import Image from "next/image";
import achievementsData from "@/content/achievements.json";
import { visible } from "@/lib/content";
import type { Achievement } from "@/lib/types";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

export default function AchievementsSection() {
  const achievements = visible(achievementsData as Achievement[]);

  return (
    <section
      id="achievements"
      className="section-anchor relative py-16 md:py-24"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-mist via-frost/60 to-mist" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          eyebrow="ACHIEVEMENTS"
          title="実績"
          lead="AIを「使ってみた」で終わらせず、副業・発信・業務効率化の中で実際に成果につなげてきた取り組みです。"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => (
            <GlassCard key={item.id} className="flex flex-col p-6">
              {item.image && (
                <Image
                  src={item.image}
                  alt={item.title}
                  width={640}
                  height={360}
                  className="mb-4 aspect-video w-full rounded-xl object-cover"
                />
              )}
              <div className="mb-3 flex items-center gap-2 text-xs text-ink-soft">
                <span className="rounded-full bg-lavender/70 px-2.5 py-0.5 text-aqua-700">
                  {item.category}
                </span>
                <span>{item.date}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink-soft">{item.summary}</p>
              <p className="mt-3 border-l-2 border-aqua-300 pl-3 text-sm text-ink">
                {item.result}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {item.tools.map((tool) => (
                  <li key={tool} className="tag">
                    {tool}
                  </li>
                ))}
              </ul>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1 text-sm text-aqua-700 hover:underline"
                >
                  詳しく見る
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
