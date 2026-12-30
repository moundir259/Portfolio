import { whatsappHref } from "@/data/site";
import { categories } from "@/data/projects";

const links = [
  ...categories.map((c) => ({ href: `#${c.id}`, label: c.label })),
  { href: "/beyond-doomsday", label: "Beyond DoomsDay" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="scroll-bar absolute inset-x-0 bottom-[-2px] h-[3px] bg-sun" aria-hidden="true" />
      <nav className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="whitespace-nowrap font-display text-lg font-extrabold text-paper">
          Moundir Rammit
        </a>
        <div className="hidden lg:flex items-center text-sm xl:gap-1 font-semibold text-mist">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-lg px-2 py-2 xl:px-3 transition-colors hover:bg-neon hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-sm whitespace-nowrap"
        >
          Start a project
        </a>
      </nav>
    </header>
  );
}
