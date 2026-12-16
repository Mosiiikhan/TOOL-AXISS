
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Button from "@/components/ui/Button";
import { SITE_NAME } from "@/lib/tools/constants";

// PWA INSTALLATION: Browser install prompt type
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const links = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Tools menu ka data. Naya tool aaye to yahan ek line add karein.
const MENU = [
  {
    title: "Image tools",
    dot: "bg-brand-600",
    tools: [
      { slug: "image-compressor", name: "Image Compressor", hint: "Reduce size to any KB" },
      { slug: "image-converter", name: "Image Converter", hint: "JPG, PNG, WebP, HEIC and more" },
      { slug: "image-resizer", name: "Image Resizer", hint: "Exact pixels or percentage" },
    ],
  },
  {
    title: "PDF tools",
    dot: "bg-rose-600",
    tools: [
      { slug: "image-to-pdf", name: "Image to PDF", hint: "Combine photos into one PDF" },
      { slug: "pdf-to-jpg", name: "PDF to JPG", hint: "Save pages as JPG images" },
      { slug: "pdf-to-png", name: "PDF to PNG", hint: "Save pages as PNG images" },
      { slug: "merge-pdf", name: "Merge PDF", hint: "Join files into one" },
      { slug: "split-pdf", name: "Split PDF", hint: "Extract or separate pages" },
      { slug: "compress-pdf", name: "Compress PDF", hint: "Make PDFs smaller" },
    ],
  },
  {
    title: "Privacy tools",
    dot: "bg-emerald-600",
    tools: [
      { slug: "image-video-metadata-viewer", name: "Metadata Viewer", hint: "See EXIF and GPS details" },
      { slug: "metadata-remover", name: "Metadata Remover", hint: "Strip location and camera info" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [shown, setShown] = useState(false); // slide-in animation ke liye
  const [mounted, setMounted] = useState(false); // portal sirf client par
  const [menuOpen, setMenuOpen] = useState(false); // desktop Tools menu

  // PWA INSTALLATION: States
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Route change par drawer aur Tools menu band karein
  useEffect(() => {
    setIsOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  // Escape key, scroll lock, aur slide-in
  useEffect(() => {
    if (!isOpen) {
      setShown(false);
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => setShown(true));

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // PWA INSTALLATION: Detect installation and browser support
  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;

    setIsInstalled(standalone);

    const ios =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    setIsIOS(ios);

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  // PWA INSTALLATION: Handle install button click
  const handleInstall = async () => {
    if (isIOS) {
      window.alert(
        "To install Tool Axiis, open this website in Safari, tap the Share button, and select 'Add to Home Screen'."
      );
      return;
    }

    if (!installPrompt) return;

    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  // Home sirf "/" par active ho, baqi links apne andar ke pages par bhi
  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const logo = (
    <>
      <span className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#0B2545] via-[#123B50] to-[#087E9B] shadow-lg shadow-[#087E9B]/30 ring-1 ring-white/20">
        <img src="/logo.svg" alt={`${SITE_NAME} logo`} className="size-6" />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight text-brand-900">
        {SITE_NAME}
      </span>
    </>
  );

  // Drawer ko <body> mein render karte hain (portal), taake koi parent ka
  // stacking/overflow/transform isay chhupa na sake.
  const drawer =
    isOpen && mounted
      ? createPortal(
          <div className="fixed inset-0 z-100 md:hidden">
            {/* Backdrop */}
            <div
              onClick={() => setIsOpen(false)}
              className={`absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-200 ${
                shown ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Drawer Panel.
                text-slate-900 + bg-white: dark mode ya parent ka text color
                is panel ke links ko "invisible" na kar sake. */}
            <aside
              className={`absolute right-0 top-0 flex h-dvh w-[85%] max-w-sm flex-col bg-white p-5 text-slate-900 shadow-2xl transition-transform duration-200 ease-out ${
                shown ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  {logo}
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setIsOpen(false)}
                  className="grid size-10 place-items-center rounded-xl bg-brand-100 text-brand-700 transition hover:bg-brand-200"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <nav className="mt-6 grid grid-cols-2 gap-2">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => setIsOpen(false)}
                    className={`rounded-xl px-4 py-2.5 text-center font-display text-base font-bold transition ${
                      isActive(l.href)
                        ? "bg-brand-600 text-white shadow-lg shadow-brand-600/30"
                        : "bg-brand-50 text-brand-900 hover:bg-brand-100"
                    }`}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              {/* Tools, category ke hisaab se. Lambi list scroll hoti hai. */}
              <div className="mt-6 min-h-0 flex-1 overflow-y-auto pr-1">
                {MENU.map((g) => (
                  <div key={g.title} className="mb-5">
                    <div className="flex items-center gap-2 px-1">
                      <span className={`size-2 rounded-full ${g.dot}`} />
                      <p className="text-sm font-bold text-slate-500">{g.title}</p>
                    </div>
                    <ul className="mt-1.5 grid gap-0.5">
                      {g.tools.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/tools/${t.slug}`}
                            onClick={() => setIsOpen(false)}
                            className="block rounded-xl px-3 py-2 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
                          >
                            {t.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Button
                  href="/tools"
                  size="lg"
                  className="w-full"
                  onClick={() => setIsOpen(false)}
                >
                  Browse all tools
                </Button>
              </div>
            </aside>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-4">
        <div className="relative mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-brand-200 bg-white/80 px-3 py-2.5 shadow-lg shadow-brand-600/10 backdrop-blur-xl sm:px-4">
          <Link href="/" className="flex items-center gap-2.5">
            {logo}
          </Link>

          {/* Desktop nav: track ke andar active item "uthi hui" chip ki tarah */}
          <nav className="hidden items-center gap-1 rounded-full bg-brand-50 p-1 ring-1 ring-brand-200 md:flex">
            {links.map((l) => {
              const cls = `rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                isActive(l.href)
                  ? "bg-white text-brand-700 shadow-sm shadow-brand-600/15"
                  : "text-slate-600 hover:text-brand-700"
              }`;

              if (l.href !== "/tools") {
                return (
                  <Link key={l.href} href={l.href} className={cls}>
                    {l.label}
                  </Link>
                );
              }

              // Tools: hover, focus ya keyboard se khulne wala menu
              return (
                <div
                  key={l.href}
                  onMouseEnter={() => setMenuOpen(true)}
                  onMouseLeave={() => setMenuOpen(false)}
                  onFocus={() => setMenuOpen(true)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                      setMenuOpen(false);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setMenuOpen(false);
                  }}
                >
                  <Link
                    href="/tools"
                    aria-haspopup="true"
                    aria-expanded={menuOpen}
                    className={`${cls} inline-flex items-center gap-1`}
                  >
                    {l.label}
                    <svg
                      viewBox="0 0 24 24"
                      className={`size-3.5 transition ${menuOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </Link>

                  {/* Panel header ki poori chaurai mein khulta hai */}
                  <div
                    className={`absolute inset-x-0 top-full pt-3 transition duration-150 ${
                      menuOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="rounded-2xl border border-brand-200 bg-white p-5 shadow-2xl shadow-brand-600/15">
                      <div className="grid gap-6 md:grid-cols-3">
                        {MENU.map((g) => (
                          <div key={g.title}>
                            <div className="flex items-center gap-2 px-3">
                              <span className={`size-2 rounded-full ${g.dot}`} />
                              <p className="text-sm font-bold text-slate-500">
                                {g.title}
                              </p>
                            </div>
                            <ul className="mt-2 grid gap-0.5">
                              {g.tools.map((t) => (
                                <li key={t.slug}>
                                  <Link
                                    href={`/tools/${t.slug}`}
                                    className="block rounded-xl px-3 py-2 transition hover:bg-brand-50"
                                  >
                                    <span className="block text-sm font-bold text-brand-900">
                                      {t.name}
                                    </span>
                                    <span className="block text-xs text-slate-500">
                                      {t.hint}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 border-t border-slate-100 pt-3">
                        <Link
                          href="/tools"
                          className="text-sm font-bold text-brand-700 hover:underline"
                        >
                          See all tools
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {/* PWA INSTALLATION: Install App button */}
            {!isInstalled && (installPrompt || isIOS) && (
              <button
                type="button"
                onClick={() => void handleInstall()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-3 py-2 text-xs font-semibold text-white shadow-md shadow-brand-600/20 transition hover:bg-brand-700 sm:text-sm"
                aria-label="Install Tool Axiis app"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3v12m-5-5 5 5 5-5" />
                  <path d="M5 17v3h14v-3" />
                </svg>
                <span className="hidden sm:inline">Install App</span>
                <span className="sm:hidden">Install</span>
              </button>
            )}

            <div className="hidden md:block">
              <Button href="/tools">All tools</Button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
              className="grid size-10 place-items-center rounded-xl bg-brand-600 text-white shadow-md shadow-brand-600/30 transition hover:bg-brand-700 md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {drawer}
    </>
  );
}
