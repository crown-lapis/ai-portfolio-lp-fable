import Image from "next/image";
import worksData from "@/content/works.json";
import { visible } from "@/lib/content";
import type { Work } from "@/lib/types";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

export default function WorksSection() {
  const works = visible(worksData as Work[]);

  return (
    <section id="works" className="section-anchor relative py-16 md:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-mist via-lavender/30 to-mist" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          eyebrow="WORKS"
          title="制作事例・ポートフォリオ"
          lead="実際に手を動かして作ってきたものの一部です。"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <GlassCard key={work.id} className="flex flex-col overflow-hidden">
              {work.image ? (
                <Image
                  src={work.image}
                  alt={work.title}
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover"
                />
              ) : (
                <div
                  className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-frost via-aqua-100 to-aqua-200"
                  aria-hidden="true"
                >
                  <span className="font-display text-sm tracking-[0.2em] text-aqua-700/70">
                    {work.type}
                  </span>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-2 self-start rounded-full bg-lavender/70 px-2.5 py-0.5 text-xs text-aqua-700">
                  {work.type}
                </span>
                <h3 className="font-display text-base font-semibold text-ink">{work.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-soft">{work.summary}</p>
                <p className="mt-3 text-xs text-ink-soft">
                  <span className="text-aqua-700">担当：</span>
                  {work.role}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {work.tools.map((tool) => (
                    <li key={tool} className="tag">
                      {tool}
                    </li>
                  ))}
                </ul>
                {work.url && (
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-sm text-aqua-700 hover:underline"
                  >
                    見てみる
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
