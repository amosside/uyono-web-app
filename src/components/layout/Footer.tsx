
import Link from "next/link";
import { Hand } from "lucide-react";

const links = [
  { href: "/learn", label: "Learn" },
  { href: "/teach", label: "Teach" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-teal-100 bg-gradient-to-b from-white to-teal-50/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        {/* Brand */}
        <div className="max-w-sm">
          <Link
            href="/"
            aria-label="Uyono home"
            className="inline-flex items-center gap-2 rounded-lg text-lg font-extrabold text-teal-800 transition-colors hover:text-teal-600 focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            <Hand className="h-5 w-5" aria-hidden="true" />
            Uyono
          </Link>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            An academic library for Deaf children, with knowledge explained
            in Nigerian Sign Language.
          </p>
        </div>

        {/* Navigation */}
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded-sm transition-colors hover:text-teal-700 focus-visible:outline-2 focus-visible:outline-teal-600"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Copyright */}
      <div className="border-t border-teal-100/80 bg-white/60 py-4 text-center text-xs text-slate-500">
        © <CurrentYear /> Uyono. Made for Deaf learners in Nigeria.
      </div>
    </footer>
  );
}
