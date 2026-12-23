"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import PlayIcon from "./PlayIcon";
import VideoModal from "./VideoModal";

export default function ProjectCard({ project }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const wide = project.format === "16:9";

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Play ${project.title}`}
        className={`tile min-w-0 ${
          wide
            ? "aspect-video w-full sm:w-auto sm:flex-[1.7778_1_0%]"
            : "order-1 aspect-[9/16] flex-[1_1_40%] sm:order-none sm:flex-[0.5625_1_0%]"
        }`}
      >
        <Image
          src={project.image}
          alt=""
          fill
          sizes={wide ? "(max-width: 640px) 94vw, 840px" : "(max-width: 640px) 48vw, 360px"}
          className="object-cover"
          style={{ objectPosition: project.imagePosition }}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 via-40% to-transparent to-75%" />
        <span className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
          <span className="play mb-3 h-11 w-11 sm:h-14 sm:w-14">
            <PlayIcon />
          </span>
          <span className="block text-xs font-semibold text-mist sm:text-sm">
            {project.client}, {project.runtime}
          </span>
          <span
            className={`heading mt-1 block !leading-tight ${wide ? "text-xl sm:text-3xl" : "text-base sm:text-xl"}`}
          >
            {project.title}
          </span>
        </span>
      </button>

      {isOpen && <VideoModal project={project} onClose={close} />}
    </>
  );
}
