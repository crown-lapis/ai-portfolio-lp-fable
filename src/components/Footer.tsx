import profile from "@/content/profile.json";
import contacts from "@/content/contacts.json";

const navItems = [
  { href: "#profile", label: "Profile" },
  { href: "#achievements", label: "Achievements" },
  { href: "#skills", label: "Skills" },
  { href: "#works", label: "Works" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const snsLinks = [
  { label: "Threads", url: contacts.threadsUrl },
  { label: "note", url: contacts.noteUrl },
  { label: "X", url: contacts.xUrl },
].filter((link) => link.url !== "");

export default function Footer() {
  return (
    <footer className="border-t border-aqua-100 bg-frost/60">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-display text-lg font-semibold text-aqua-700">
              AIを、仕事に使える形へ。
            </p>
            <p className="mt-3 max-w-md text-sm text-ink-soft">
              AI活用・文章作成・業務効率化のサポートをしています。
              日々の仕事に落とし込める形で、一緒に整えていきましょう。
            </p>
            {snsLinks.length > 0 && (
              <div className="mt-4 flex gap-3">
                {snsLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-aqua-700 hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
          <nav
            className="flex flex-wrap items-start gap-x-6 gap-y-2 md:justify-end"
            aria-label="フッターナビゲーション"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-ink-soft transition-colors hover:text-aqua-700"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="light-line mt-10" aria-hidden="true" />
        <p className="mt-6 text-center text-xs text-ink-soft">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
