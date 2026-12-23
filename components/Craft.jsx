import { process, toolkit } from "@/data/site";

export default function Craft() {
  return (
    <section id="process" className="bg-paper py-20 text-ink sm:py-28">
      <div className="wrap">
        <h2 className="heading mb-12 text-4xl !text-ink sm:text-5xl">How it gets made</h2>
        <ol className="mb-20 grid gap-10 md:grid-cols-3">
          {process.map((p, i) => (
            <li key={p.step}>
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-sun font-display text-xl font-extrabold">
                {i + 1}
              </span>
              <h3 className="mb-2 mt-5 font-display text-2xl font-extrabold">{p.step}</h3>
              <p className="leading-relaxed text-[#3A4666]">{p.detail}</p>
            </li>
          ))}
        </ol>

        <h2 className="heading mb-6 text-3xl !text-ink sm:text-4xl">The toolkit</h2>
        <dl className="divide-y divide-[#CBD5EE]">
          {toolkit.map((tool) => (
            <div key={tool.name} className="flex flex-col py-4 sm:flex-row sm:items-baseline">
              <dt className="font-display text-xl font-extrabold sm:w-64">{tool.name}</dt>
              <dd className="text-[#3A4666]">{tool.use}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
