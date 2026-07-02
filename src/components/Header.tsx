"use client";

import { useState } from "react";

const navItems = [
  { href: "#profile", label: "Profile" },
  { href: "#achievements", label: "Achievements" },
  { href: "#skills", label: "Skills" },
  { href: "#works", label: "Works" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/60 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <a href="#top" className="font-display text-lg font-semibold text-aqua-700">
          AIを、仕事に使える形へ。
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="ページ内ナビゲーション">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-soft transition-colors hover:text-aqua-700"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-aqua-500 to-aqua-700 px-5 py-2 text-sm font-medium text-white shadow-glass transition-all hover:brightness-105"
          >
            相談する
          </a>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-aqua-200 bg-white/70 text-aqua-700 lg:hidden"
          aria-expanded={open}
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          onClick={() => setOpen(!open)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-white/60 bg-white/85 px-4 pb-4 pt-2 backdrop-blur-md lg:hidden"
          aria-label="モバイルナビゲーション"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-lg px-3 py-2.5 text-sm text-ink-soft hover:bg-frost hover:text-aqua-700"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 block rounded-full bg-gradient-to-r from-aqua-500 to-aqua-700 px-5 py-2.5 text-center text-sm font-medium text-white"
            onClick={() => setOpen(false)}
          >
            相談する
          </a>
        </nav>
      )}
    </header>
  );
}
