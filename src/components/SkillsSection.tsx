import skillsData from "@/content/skills.json";
import { visible } from "@/lib/content";
import type { Skill } from "@/lib/types";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

export default function SkillsSection() {
  const skills = visible(skillsData as Skill[]);
  // カテゴリごとにグループ化（JSONの登場順を維持）
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="section-anchor mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionTitle
        eyebrow="SKILLS"
        title="できること・スキルセット"
        lead="「AIで何ができるの？」という段階から一緒に整理できます。相談・依頼できる内容をカテゴリごとにまとめました。"
      />
      <div className="space-y-10">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="mb-4 flex items-center gap-3 font-display text-lg font-semibold text-ink">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-aqua-300 to-aqua-700" aria-hidden="true" />
              {category}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <GlassCard key={skill.id} className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-bold text-ink">{skill.title}</h4>
                      <span className="shrink-0 rounded-full bg-frost px-2.5 py-0.5 text-[11px] text-aqua-700">
                        {skill.level}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-soft">{skill.description}</p>
                    {skill.tools.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {skill.tools.map((tool) => (
                          <li key={tool} className="tag">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    )}
                  </GlassCard>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
