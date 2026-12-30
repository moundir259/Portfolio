const faces = ["itachi", "goku", "netero", "luffy", "hisoka", "zoro", "saitama", "minato"];

// Home page section that leads to the fighter select screen.
export default function DoomsdayTeaser() {
  return (
    <section id="beyond-doomsday" className="stage py-20 sm:py-28">
      <div className="wrap">
        <a href="/beyond-doomsday" className="tile">
          <span className="grid grid-cols-4 sm:grid-cols-8" aria-hidden="true">
            {faces.map((id) => (
              <img
                key={id}
                src={`/images/doomsday/faces/${id}.webp`}
                alt=""
                width="320"
                height="320"
                loading="lazy"
                className="aspect-square w-full object-cover sm:aspect-[3/4]"
              />
            ))}
          </span>
          <span className="relative flex flex-col items-start gap-6 bg-panel p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <span>
              <span className="heading block text-4xl sm:text-6xl">Beyond DoomsDay</span>
              <span className="mt-3 block text-lg text-mist">
                Pick two anime fighters and watch them clash.
              </span>
            </span>
            <span className="btn whitespace-nowrap">Enter the arena</span>
          </span>
        </a>
      </div>
    </section>
  );
}
