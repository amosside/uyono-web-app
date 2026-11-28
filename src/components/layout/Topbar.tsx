
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  GraduationCap,
  Info,
  Mail,
  Hand,
} from "lucide-react";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/teach", label: "Teach", icon: GraduationCap },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
];

function TopbarView({ pathname }: { pathname: string }) {
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed top-5 left-1/2 z-50 w-[95%] max-w-fit -translate-x-1/2">
      <nav
        aria-label="Main"
        className="
          flex items-center gap-1
          rounded-2xl
          border border-teal-100
          bg-white/95
          px-2 py-2
          shadow-[0_8px_30px_rgba(15,118,110,0.12)]
          backdrop-blur-xl
        "
      >
        <Link
          href="/"
          aria-label="Uyono home"
          className="
            flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5
            text-sm font-extrabold text-teal-800
            transition-colors hover:bg-teal-50
            focus-visible:outline-2 focus-visible:outline-teal-600
          "
        >
          <Hand className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">Uyono</span>
        </Link>

        <div
          className="mx-1 h-6 w-px bg-teal-100"
          aria-hidden="true"
        />

        <ul className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map(({ href, label, icon: Icon }) => {
            const active = isActive(href);

            return (
              <li key={href} className="shrink-0">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  aria-label={label}
                  className={`
                    flex items-center gap-2 rounded-xl px-3 py-2.5
                    text-sm font-semibold
                    transition-all duration-300 ease-in-out
                    focus-visible:outline-2 focus-visible:outline-teal-600
                    ${
                      active
                        ? "bg-teal-700 text-white shadow-md shadow-teal-900/15"
                        : "text-slate-600 hover:bg-teal-200 hover:text-teal-800"
                    }
                  `}
                >
                  <Icon
                    className={`h-4 w-4 transition-transform duration-300 ${
                      active ? "scale-110" : ""
                    }`}
                    aria-hidden="true"
                  />

                  <span className="hidden whitespace-nowrap sm:inline">
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export function TopbarFallback() {
  return <TopbarView pathname="" />;
}

export default function Topbar() {
  const pathname = usePathname();

  return <TopbarView pathname={pathname} />;
}
