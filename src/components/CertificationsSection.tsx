import certificationsData from "@/content/certifications.json";
import { visible } from "@/lib/content";
import type { Certification } from "@/lib/types";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

export default function CertificationsSection() {
  const certifications = visible(certificationsData as Certification[]);

  return (
    <section
      id="certifications"
      className="section-anchor mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24"
    >
      <SectionTitle
        eyebrow="LEARNING"
        title="資格・学習歴・受講歴"
        lead="学んで終わりではなく、日々の仕事や発信の中で実践しながら積み重ねています。"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {certifications.map((item) => (
          <GlassCard key={item.id} className="p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                <p className="mt-1 text-xs text-ink-soft">
                  {item.issuer}｜{item.acquiredDate}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-frost px-2.5 py-0.5 text-[11px] text-aqua-700">
                {item.category}
              </span>
            </div>
            <p className="mt-3 text-sm text-ink-soft">{item.description}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
