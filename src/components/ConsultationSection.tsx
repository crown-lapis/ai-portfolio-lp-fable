import consultationsData from "@/content/consultations.json";
import { visible } from "@/lib/content";
import type { Consultation } from "@/lib/types";
import SectionTitle from "./SectionTitle";

export default function ConsultationSection() {
  const consultations = visible(consultationsData as Consultation[]);

  return (
    <section className="relative py-16 md:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-mist via-frost/70 to-mist" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionTitle
          eyebrow="CONSULTATION"
          title="こんな相談ができます"
          lead="ひとつでも当てはまったら、お気軽にご連絡ください。"
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {consultations.map((item) => (
            <li
              key={item.id}
              className="glass glass-hover flex items-start gap-3 p-5"
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-aqua-300 to-aqua-500 text-white"
                aria-hidden="true"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2.5 6.5L5 9l4.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p className="text-sm text-ink">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
