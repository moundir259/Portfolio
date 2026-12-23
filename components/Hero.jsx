"use client";

import { useState } from "react";
import Image from "next/image";
import { site, whatsappHref } from "@/data/site";
import PlayIcon from "./PlayIcon";

const HOOK_VIDEO_ID = "Dq1qh2QqoYY";

// The artwork is 16:9 and must never be cropped, so it sits in a 16:9 stage
// sized to fit the screen, with a blurred copy filling the space around it.
export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-ink pb-10 pt-24"
    >
      <h1 className="sr-only">
        {site.name}, {site.role}
      </h1>

      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero-cta.webp"
          alt=""
          fill
          sizes="256px"
          quality={40}
          className="scale-110 object-cover opacity-60 blur-3xl"
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div
        className="relative z-10 aspect-video w-full overflow-hidden bg-ink sm:rounded-2xl sm:shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        style={{ maxWidth: "min(94vw, max(60vw, calc((100svh - 14rem) * 16 / 9)), 1672px)" }}
      >
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${HOOK_VIDEO_ID}?autoplay=1&rel=0`}
            title={`${site.name} showreel`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <Image
              src="/images/hero-cta.webp"
              alt="Professional video editing: vlogs and podcasts, reels and shorts, real estate and promo"
              fill
              preload
              sizes="94vw"
              quality={90}
              className="object-contain"
            />
            {/* The "Order now!" button drawn in the artwork really works */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order now on WhatsApp"
              className="absolute left-[11.3%] top-[76.2%] h-[15%] w-[29.2%] -rotate-3 rounded-[999px] transition-shadow hover:shadow-[0_0_0_4px_#fff,0_0_50px_12px_rgba(255,212,0,0.7)]"
            />
          </>
        )}
      </div>

      <div className="relative z-10 mt-8 flex w-full flex-col items-stretch justify-center gap-5 px-5 sm:w-auto sm:flex-row">
        <button type="button" onClick={() => setIsPlaying(!isPlaying)} className="btn sm:px-9">
          {isPlaying ? (
            "Close the reel"
          ) : (
            <>
              <PlayIcon /> Watch the reel
            </>
          )}
        </button>
        <a href="#work" className="btn btn-blue sm:px-9">
          See the projects
        </a>
      </div>
    </section>
  );
}
