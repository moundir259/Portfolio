const credits = [
  "Hamoud Boualem",
  "El-Madina",
  "Nike",
  "Seedance 2.0",
  "Veo 3",
  "Kling 3.0",
  "Runway Gen-3",
  "Higgsfield",
];

export default function Ticker() {
  return (
    <div className="marquee overflow-hidden bg-sun py-4">
      <div className="marquee-track">
        {[...credits, ...credits].map((c, i) => (
          <span
            key={i}
            aria-hidden={i >= credits.length}
            className="flex items-center whitespace-nowrap font-display text-lg font-extrabold text-ink"
          >
            <span className="mx-7">{c}</span>
            <span className="h-2 w-2 rounded-full bg-play" />
          </span>
        ))}
      </div>
    </div>
  );
}
