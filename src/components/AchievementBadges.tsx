import badgesData from "@/content/badges.json";
import { visible } from "@/lib/content";
import type { Badge } from "@/lib/types";

/** ファーストビュー直下の実績ミニバッジ */
export default function AchievementBadges() {
  const badges = visible(badgesData as Badge[]);
  if (badges.length === 0) return null;

  return (
    <section className="relative pb-6">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-3 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        {badges.map((badge) => (
          <li
            key={badge.id}
            className="glass flex items-center justify-center px-4 py-3 text-center text-sm text-ink"
          >
            {badge.emphasis && badge.label.includes(badge.emphasis) ? (
              <span>
                {badge.label.split(badge.emphasis)[0]}
                <strong className="font-display text-base font-semibold text-aqua-700">
                  {badge.emphasis}
                </strong>
                {badge.label.split(badge.emphasis)[1]}
              </span>
            ) : (
              badge.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
