// Beyond DoomsDay: the fighter roster and the fights.
//
// Add a fight: add an entry to `fights` below. The two fighters start glowing
// on their own.
// Add full-body art: save it as public/images/doomsday/full/<id>.webp
// (2:3, black background, facing right) and set `full: true` on the fighter.

const fighter = (id, name, ar, power, aura, full = false, face = true) => ({
  id,
  name,
  ar,
  power,
  aura,
  full,
  face,
});

// Order = slots 1 to 36. The grid is read from right to left.
export const roster = [
  fighter("jiraiya", "Jiraiya", "جيرايا", "Sage Mode", "#ff7a3d"),
  fighter("kakashi", "Kakashi Hatake", "كاكاشي هاتاكي", "Lightning Blade", "#6fb7ff"),
  fighter("minato", "Minato Namikaze", "ميناتو ناميكازي", "Flying Raijin", "#ffd400"),
  fighter("hiruzen", "Hiruzen Sarutobi", "هيروزن ساروتوبي", "Five-Element Jutsu", "#d9a066"),
  fighter("madara", "Madara Uchiha", "مادارا أوتشيها", "Perfect Susanoo", "#4f7bff"),
  fighter("itachi", "Itachi Uchiha", "إيتاتشي أوتشيها", "Tsukuyomi", "#ff3040", true),

  fighter("kurapika", "Kurapika", "كورابيكا", "Emperor Time", "#ff5a36"),
  fighter("gon", "Gon Freecss", "غون فريكس", "Jajanken", "#58d64f"),
  fighter("obito", "Obito Uchiha", "أوبيتو أوتشيها", "Kamui", "#ff6a2b"),
  fighter("tsunade", "Tsunade", "تسونادي", "Strength of a Hundred", "#8fd6a8"),
  fighter("sakura", "Sakura Haruno", "ساكورا هارونو", "Cherry Blossom Impact", "#ff7fb0"),
  fighter("sasuke", "Sasuke Uchiha", "ساسكي أوتشيها", "Chidori", "#7d8bff"),

  fighter("silva", "Silva Zoldyck", "سيلفا زولديك", "Explosive Orbs", "#9fd0ff"),
  fighter("zeno", "Zeno Zoldyck", "زينو زولديك", "Dragon Dive", "#b9c9ff"),
  fighter("netero", "Isaac Netero", "إسحاق نيتيرو", "100-Type Guanyin", "#ffb938", true),
  fighter("chrollo", "Chrollo Lucilfer", "كورولو لوسيلفر", "Skill Hunter", "#a36bff", true),
  fighter("hisoka", "Hisoka Morow", "هيسوكا مورو", "Bungee Gum", "#ff4fa3"),
  fighter("killua", "Killua Zoldyck", "كيلوا زولديك", "Godspeed", "#7fd4ff"),

  fighter("shanks", "Shanks", "شانكس", "Conqueror's Haki", "#ff3b3b"),
  fighter("mihawk", "Dracule Mihawk", "دراكول ميهوك", "Black Blade Yoru", "#7fe0a0"),
  fighter("zoro", "Roronoa Zoro", "رورونوا زورو", "Three-Sword Style", "#35d07f"),
  fighter("luffy", "Monkey D. Luffy", "مونكي دي لوفي", "Gear 5", "#ff4d3d"),
  fighter("goku", "Son Goku", "سون غوكو", "Kamehameha", "#3fa9ff"),
  fighter("beyond", "Beyond Netero", "بيوند نيتيرو", "Unknown", "#8fa3ff"),

  fighter("garou", "Garou", "غارو", "Hero Hunter Instinct", "#c9d3ff"),
  fighter("genos", "Genos", "جينوس", "Incineration Cannon", "#ffb52e"),
  fighter("saitama", "Saitama", "سايتاما", "Serious Punch", "#ffe14d"),
  fighter("sabo", "Sabo", "سابو", "Dragon Claw", "#5a9bff"),
  fighter("ace", "Portgas D. Ace", "بورتغاس دي إيس", "Fire Fist", "#ff7a1a"),
  fighter("whitebeard", "Edward Newgate", "إدوارد نيوغيت", "Tremor Fruit", "#e6ecff"),

  fighter("bang", "Bang (Silver Fang)", "بانغ", "Water Stream Fist", "#8fd3ff"),
  fighter("maha", "Maha Zoldyck", "ماها زولديك", "Assassin's Origin", "#9a4dff", true),
  fighter("naruto", "Naruto Uzumaki", "ناروتو أوزوماكي", "Rasengan", "#3fb4ff", true),
  fighter("gojo", "Satoru Gojo", "ساتورو غوجو", "Limitless", "#8a6bff", false, false), // no portrait yet
  null,
  null,
];

const youtube = (id, by) => ({
  href: `https://www.youtube.com/watch?v=${id}`,
  thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  site: "YouTube",
  by,
  wide: true,
});

const tiktok = (handle, id, wide = false) => ({
  href: `https://www.tiktok.com/@${handle}/video/${id}`,
  thumb: `/images/doomsday/thumbs/${id}.webp`,
  site: "TikTok",
  by: `@${handle}`,
  wide,
});

export const fights = [
  { pair: ["maha", "netero"], videos: [youtube("SMFK2DHRu3M", "HxH Theories PH")] },
  { pair: ["chrollo", "silva"], videos: [youtube("WXS7XaaMVU0", "HxH Theories PH")] },
  { pair: ["chrollo", "hisoka"], videos: [youtube("kLMlvETA0Io", "MoundiR | Explore")] },
  { pair: ["goku", "saitama"], videos: [tiktok("aprilai.channel", "7722344857699618079")] },
  { pair: ["naruto", "luffy"], videos: [tiktok("fan_anime5776", "7720708546655964429", true)] },
  {
    pair: ["itachi", "minato"],
    videos: [
      tiktok("superanimeka", "7722247101123415329", true),
      tiktok("desdeuxsens", "7720556521645493537", true),
    ],
  },
  { pair: ["mihawk", "zoro"], videos: [tiktok("jbs6280", "7648986997347929365", true)] },
  { pair: ["gon", "hisoka"], videos: [tiktok("fullmetalkage", "7721272862190865677")] },
  { pair: ["jiraiya", "gojo"], videos: [tiktok("universeanime.ai", "7721594193960799489")] },
];

export const findFight = (a, b) =>
  fights.find(({ pair }) => pair.includes(a) && pair.includes(b)) || null;

export const opponentsOf = (id) =>
  fights.filter(({ pair }) => pair.includes(id)).map(({ pair }) => pair.find((p) => p !== id));
