import Image from "next/image";
import { categories, projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const inCategory = (id) => projects.filter((p) => p.category === id);

const isWide = (p) => p.format === "16:9";

// One landscape video leads each row, followed by its vertical companions.
function toRows(items) {
  const wide = items.filter(isWide);
  const tall = items.filter((p) => !isWide(p));
  if (!wide.length) return [tall];
  const perRow = Math.ceil(tall.length / wide.length);
  return wide.map((w, i) => [w, ...tall.slice(i * perRow, (i + 1) * perRow)]);
}

function CategoryButtons() {
  return (
    <div className="grid gap-4 sm:grid-cols-3 sm:gap-6">
      {categories.map((c) => {
        const count = inCategory(c.id).length;
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            data-accent={c.id}
            className="tile h-32 sm:h-64"
          >
            <Image
              src={c.cover}
              alt=""
              fill
              sizes="(max-width: 640px) 94vw, 380px"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
            <span className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
              <span>
                <span className="heading block text-2xl">{c.label}</span>
                <span className="mt-1 block text-sm font-semibold text-mist">
                  {count} {count === 1 ? "video" : "videos"}
                </span>
              </span>
              <span className="play h-10 w-10 shrink-0" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v16M5 13l7 7 7-7" />
                </svg>
              </span>
            </span>
          </a>
        );
      })}
    </div>
  );
}

function CategorySection({ category }) {
  const items = inCategory(category.id);
  if (!items.length) return null;
  const onlyTall = !items.some(isWide);

  const header = (
    <div className={onlyTall ? "lg:w-[42%] lg:shrink-0" : "mb-10 sm:mb-12"}>
      <h3 className="heading text-4xl sm:text-6xl">{category.label}</h3>
      <p className="mt-4 max-w-md text-lg text-mist">{category.intro}</p>
    </div>
  );

  return (
    <section id={category.id} data-accent={category.id} className="stage py-20 sm:py-28">
      <div className={`wrap ${onlyTall ? "flex flex-col gap-10 lg:flex-row lg:items-center" : ""}`}>
        {header}
        {/* On phones the rows dissolve: wide videos first, then vertical ones in pairs */}
        <div className="flex w-full flex-wrap gap-4 sm:flex-col sm:flex-nowrap sm:gap-6">
          {toRows(items).map((row, i) => (
            <div
              key={row[0].videoUrl}
              className={`contents sm:flex sm:gap-6 ${i % 2 ? "sm:flex-row-reverse" : ""}`}
            >
              {row.map((p) => (
                <ProjectCard key={p.videoUrl} project={p} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Work() {
  return (
    <div id="work">
      <section className="stage py-20 sm:py-28">
        <div className="wrap">
          <h2 className="heading mb-10 max-w-3xl text-4xl sm:mb-14 sm:text-6xl">
            Pick what you came to watch.
          </h2>
          <CategoryButtons />
        </div>
      </section>
      {categories.map((c) => (
        <CategorySection key={c.id} category={c} />
      ))}
    </div>
  );
}
