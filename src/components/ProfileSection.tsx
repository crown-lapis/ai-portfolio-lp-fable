import Image from "next/image";
import profile from "@/content/profile.json";
import contacts from "@/content/contacts.json";
import SectionTitle from "./SectionTitle";
import GlassCard from "./GlassCard";

const snsLinks = [
  { label: "Threads", url: contacts.threadsUrl },
  { label: "note", url: contacts.noteUrl },
  { label: "X", url: contacts.xUrl },
].filter((link) => link.url !== "");

export default function ProfileSection() {
  return (
    <section id="profile" className="section-anchor mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
      <SectionTitle eyebrow="PROFILE" title="プロフィール" />
      <GlassCard hover={false} className="p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-10">
          <div className="mx-auto md:mx-0">
            {profile.image ? (
              <Image
                src={profile.image}
                alt={`${profile.name}のプロフィール写真`}
                width={144}
                height={144}
                className="h-36 w-36 rounded-full border-2 border-white object-cover shadow-glass"
              />
            ) : (
              <div
                className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-aqua-100 to-aqua-300 shadow-glass"
                aria-hidden="true"
              >
                <span className="font-display text-3xl font-semibold text-white">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
          <div>
            <p className="font-display text-xl font-semibold text-ink">{profile.name}</p>
            <p className="mt-1 text-sm text-aqua-700">{profile.title}</p>
            <div className="mt-5 space-y-4">
              {profile.bio.map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-ink-soft md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {profile.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
            {snsLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {snsLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-aqua-300 bg-white/60 px-4 py-1.5 text-xs text-aqua-700 transition-colors hover:bg-white"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </section>
  );
}
