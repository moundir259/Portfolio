import Image from "next/image";
import { site } from "@/data/site";

const facts = [
  { label: "Based in", value: "Kraków, Poland" },
  { label: "Works in", value: "Arabic, French, English" },
  { label: "Focus", value: "Cinematic films, education, marketing ads" },
  { label: "Available for", value: "Brand campaigns, worldwide" },
];

export default function About() {
  return (
    <section id="about" className="stage py-20 sm:py-28">
      <div className="wrap grid items-center gap-12 md:grid-cols-12">
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl md:col-span-5 md:max-w-none">
          <Image
            src="/images/profile.webp"
            alt="Portrait of Moundir Rammit"
            fill
            sizes="(max-width: 768px) 90vw, 460px"
            className="object-cover object-[center_15%]"
          />
        </div>

        <div className="md:col-span-7">
          <h2 className="heading mb-8 text-4xl sm:text-5xl">
            A director’s eye, an engineer’s pipeline.
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-mist">
            I’m <span className="font-bold text-paper">{site.name}</span>, an AI Creative Director
            and Visual Artist based in {site.location}. Over the years I’ve built a
            multidisciplinary workflow combining AI, filmmaking, and photography to produce
            cinematic content for brands, commercial products, and narrative projects.
          </p>
          <p className="mb-10 text-lg leading-relaxed text-mist">
            I create AI-first commercials, educational shorts, UGC campaigns, and high-end visuals
            that blend real-world production with generative tools, made to capture attention,
            communicate emotion, and deliver results.
          </p>
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-sm text-mist">{f.label}</dt>
                <dd className="font-bold text-paper">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
