// The site shows one section per category, in this order.
export const categories = [
  {
    id: "cinematic",
    label: "Cinematic",
    intro: "Launch films, moods and motion studies. Ideas I shoot to see how far they go.",
    cover: "/images/covers/hoshi-cover.webp",
  },
  {
    id: "education",
    label: "Education",
    intro: "Everyday chemistry explained in Algerian Darija, one small story at a time.",
    cover: "/images/covers/water-fire-cover.webp",
  },
  {
    id: "ads",
    label: "Marketing Ads",
    intro: "Commercials and social ads for restaurants, food and drink brands.",
    cover: "/images/covers/sukiennice-cover.webp",
  },
];

// Add new work by adding an object to this array. It appears in the
// section named by its category: "cinematic", "education" or "ads".
//
// format:   "16:9" (landscape) or "9:16" (vertical)
// videoUrl: a YouTube link (watch, youtu.be or shorts) or a direct .mp4 link
// Optional: titleAr (Arabic title), tools, imagePosition (cover crop)
export const projects = [
  {
    category: "cinematic",
    client: "HOSHI",
    title: "Draw. Don't Wish!",
    tagline: "The impossible launch — a pen that gives life to whatever it draws.",
    year: "2026",
    format: "16:9",
    runtime: "0:40",
    role: "AI Creative Direction · Cinematography · Edit",
    description:
      "A 30–40 second cinematic launch spot for something impossible: HOSHI, a pen filled with an elixir-of-life ink that brings to life anything it draws. Built as a product launch film — the promise of the pen, the drawing, and the moment the sketch breathes — made to feel like the kind of product people would line up at 6am to own.",
    tools: ["Seedance 2.0", "Veo 3", "CapCut"],
    image: "/images/covers/hoshi-cover.webp",
    videoUrl: "https://youtu.be/yCVyuELk-L0",
  },
  {
    category: "cinematic",
    client: "Personal Project",
    title: "When I Disconnect",
    tagline: "The world fades out the moment the music starts.",
    year: "2026",
    format: "9:16",
    runtime: "0:20",
    role: "AI Creative Direction · Edit",
    description:
      "A POV creative piece built around a simple idea — headphones on, world off. Mood over message.",
    tools: ["CapCut", "AI Video Generation"],
    image: "/images/covers/disconnect-cover.webp",
    videoUrl: "https://youtube.com/shorts/lFsLw-hXllY",
  },
  {
    category: "cinematic",
    client: "Personal Project",
    title: "#Just_Do_It",
    tagline: "One cut, one beat, no wasted frames.",
    year: "2026",
    format: "9:16",
    runtime: "0:08",
    role: "AI Creative Direction · Edit",
    description:
      "An 8-second personal motion study — a single sharp cut built around momentum rather than narrative.",
    tools: ["CapCut", "AI Video Generation"],
    image: "/images/covers/just-do-it-cover.webp",
    videoUrl: "https://youtube.com/shorts/lfemswoz_vk",
  },
  {
    category: "education",
    client: "Chemistry in Darija",
    title: "Water vs Fire",
    titleAr: "شكون أقوى، الما ولا النار؟",
    tagline: "How a single drop of water puts out a burning log.",
    year: "2026",
    format: "9:16",
    runtime: "1:48",
    role: "Concept · Script · Edit",
    description:
      "A teapot over hot coals, a drop of water on a burning log. This short tracks where the heat goes, what really feeds a flame, and why the oxygen in water doesn't help it burn. Explained in Algerian Darija.",
    image: "/images/covers/water-fire-cover.webp",
    videoUrl: "https://youtube.com/shorts/nWwLY3ORoz0",
  },
  {
    category: "education",
    client: "Chemistry in Darija",
    title: "Who Made the Dough Rise?",
    titleAr: "شكون نفخ العجينة؟",
    tagline: "The chemistry of home-baked bread, told by one bubble.",
    year: "2026",
    format: "9:16",
    runtime: "1:46",
    role: "Concept · Script · Edit",
    description:
      "Why does dough rise when nobody touches it? This short goes inside a loaf of khobz eddar and follows a single bubble: where yeast finds its sugar, how the CO₂ forms, and why the dough holds on to it. Explained in Algerian Darija.",
    image: "/images/covers/bread-dough-cover.webp",
    videoUrl: "https://youtube.com/shorts/VCcPmT-FWCE",
  },
  {
    category: "ads",
    client: "Restauracja Sukiennice",
    title: "A Winter Tale",
    tagline: "From Kraków's snowy Main Square to a warm table.",
    year: "2026",
    format: "16:9",
    runtime: "1:01",
    role: "Concept · Direction · Edit",
    description:
      "A short Christmas film for Restauracja Sukiennice: from the snow-covered old-town square, through the front door, to the table and the team behind it. A creative sample made as a gift for the restaurant, with AI-generated visuals, music and voice-over, edited by hand.",
    image: "/images/covers/sukiennice-cover.webp",
    videoUrl: "https://youtu.be/tOPP7Cr1jP4",
  },
  {
    category: "ads",
    client: "El-Madina Restaurant",
    title: "Every Bite Worth It",
    tagline: "A restaurant reel built for the scroll, not the billboard.",
    year: "2026",
    format: "9:16",
    runtime: "0:15",
    role: "AI Creative Direction · UGC Direction · Post",
    description:
      "El-Madina needed a presentation reel that felt native to Reels and TikTok — close, warm, appetite-first. Shot in vertical 9:16 with UGC pacing and generative food styling, the piece is built to stop a thumb mid-scroll and hold it through the last frame.",
    tools: ["Seedance 2.0", "Veo 3", "Higgsfield"],
    image: "/images/covers/el-madina-cover.webp",
    videoUrl:
      "https://res.cloudinary.com/slek0sfq/video/upload/v1784629253/El-Madina_Presentation_oc4cmb.mp4",
  },
  {
    category: "ads",
    client: "Hamoud Boualem",
    title: "La Klasse",
    tagline: "A 148-year-old house, shot like it was made yesterday.",
    year: "2026",
    format: "16:9",
    runtime: "0:11",
    role: "AI Creative Direction · Cinematography · Post",
    description:
      "Hamoud Boualem has been Algeria's soft drink since 1878, born in Belcourt, Algiers. For 'La Klasse', the brief was to give a heritage brand a contemporary commercial pulse — full cinematic lighting, product choreography, and a pace built for broadcast and premium digital placements, generated and composited entirely through an AI-first production pipeline.",
    tools: ["Seedance 2.0", "Kling 3.0", "Runway Gen-3"],
    image: "/images/covers/hamoud-cover.webp",
    imagePosition: "50% 62%",
    videoUrl:
      "https://res.cloudinary.com/slek0sfq/video/upload/v1784629127/Hammoud_La_Klasse_dblkty.mp4",
  },
  {
    category: "ads",
    client: "Pomidory z Piotrowic",
    title: "Pomidory z Piotrowic",
    tagline: "A family harvest story, told for the local feed.",
    year: "2026",
    format: "9:16",
    runtime: "0:26",
    role: "AI Creative Direction · Edit",
    description:
      "A warm, short-form introduction for a family-run Polish tomato grower — built to carry their harvest and quality story to a local Facebook audience.",
    tools: ["CapCut", "AI Video Generation"],
    image: "/images/covers/pomidory-cover.webp",
    videoUrl: "https://youtube.com/shorts/J9X8aM_NEeU",
  },
];
