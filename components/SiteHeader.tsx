import Link from "next/link";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#hackathons", label: "Hackathons" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between gap-6 py-6">
      <Link href="/" className="font-display text-base font-semibold no-underline">
        Ahmed Ltayef
      </Link>
      <nav aria-label="Main" className="flex items-center gap-1 md:gap-6">
        <ul className="hidden items-center gap-6 font-display text-sm md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-muted no-underline transition-colors duration-[120ms] hover:text-text">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}
