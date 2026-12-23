"use client";

import { useEffect, useRef } from "react";

function getYouTubeId(url) {
  return url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]+)/)?.[1];
}

export default function VideoModal({ project, onClose }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const youtubeId = getYouTubeId(project.videoUrl);
  const portrait = project.format === "9:16";

  // A native modal dialog keeps keyboard focus inside and closes on Escape.
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.showModal();
    // Otherwise the YouTube frame takes focus and swallows the Escape key.
    closeRef.current.focus({ preventScroll: true });
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="player"
      aria-label={project.title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (!e.target.closest("[data-keep-open]")) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="btn btn-sm !fixed right-4 top-4 z-10 sm:right-8 sm:top-6"
      >
        Close
      </button>
      <div
        className={`mx-auto flex min-h-full w-full flex-col items-center justify-center gap-6 px-4 pb-8 pt-20 ${
          portrait ? "max-w-5xl md:flex-row md:gap-12" : "max-w-5xl"
        }`}
      >
        <div
          data-keep-open
          className="shrink-0 overflow-hidden rounded-2xl bg-black"
          style={
            portrait
              ? { aspectRatio: "9 / 16", width: "min(100%, calc(72svh * 9 / 16))" }
              : { aspectRatio: "16 / 9", width: "min(100%, calc(62svh * 16 / 9))" }
          }
        >
          {youtubeId ? (
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={project.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              className="h-full w-full object-contain"
              src={project.videoUrl}
              controls
              autoPlay
              playsInline
            />
          )}
        </div>

        <div data-keep-open className="w-full max-w-3xl">
          <h2 className="heading text-2xl sm:text-3xl">{project.title}</h2>
          {project.titleAr && (
            <p lang="ar" dir="rtl" className="mt-2 w-fit text-xl font-bold text-sun">
              {project.titleAr}
            </p>
          )}
          <p className="mt-3 font-semibold text-paper">{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-mist sm:text-base">{project.description}</p>
          {project.tools && (
            <p className="mt-3 text-sm text-mist">Made with {project.tools.join(", ")}</p>
          )}
          {youtubeId && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-blue mt-6"
            >
              Open on YouTube
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
