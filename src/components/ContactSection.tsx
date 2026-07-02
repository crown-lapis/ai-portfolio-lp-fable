import contacts from "@/content/contacts.json";
import SectionTitle from "./SectionTitle";
import CTAButton from "./CTAButton";

export default function ContactSection() {
  // メインCTA：Googleフォーム > LINE > メール の順で使えるものを採用
  const mainCta = contacts.googleFormUrl
    ? { href: contacts.googleFormUrl, label: "相談フォームを開く", external: true }
    : contacts.lineUrl
      ? { href: contacts.lineUrl, label: "LINEで相談する", external: true }
      : { href: `mailto:${contacts.email}`, label: "メールで相談する", external: false };

  const subLinks = [
    { label: "Threads", url: contacts.threadsUrl },
    { label: "note", url: contacts.noteUrl },
    { label: "X", url: contacts.xUrl },
    { label: "LINE", url: contacts.lineUrl },
  ].filter((link) => link.url !== "" && link.url !== mainCta.href);

  return (
    <section
      id="contact"
      className="section-anchor mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24"
    >
      <SectionTitle eyebrow="CONTACT" title="お問い合わせ" />
      <div className="glass relative overflow-hidden p-8 text-center md:p-14">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-aqua-100/60 blur-2xl" aria-hidden="true" />
        <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-lavender/50 blur-2xl" aria-hidden="true" />
        <p className="relative font-display text-xl font-semibold text-ink md:text-2xl">
          まずは、気軽にご相談ください。
        </p>
        <p className="relative mx-auto mt-4 max-w-xl text-sm text-ink-soft md:text-base">
          「何から聞けばいいかわからない」という状態でも大丈夫です。
          今のお仕事の内容をお聞きしながら、AIをどこに使えそうか一緒に整理するところから始められます。
        </p>
        <div className="relative mt-8">
          <CTAButton href={mainCta.href} external={mainCta.external} className="px-10 py-3.5">
            {mainCta.label}
          </CTAButton>
        </div>
        {subLinks.length > 0 && (
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            {subLinks.map((link) => (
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
    </section>
  );
}
