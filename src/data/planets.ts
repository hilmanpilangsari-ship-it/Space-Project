export interface Planet {
  id: string;
  name: {
    en: string;
    id: string;
  };
  gravity: number; // in m/s^2 (Standard International unit)
  color: string;
  glow: string;
  border: string;
  bg: string;
  description: {
    en: string;
    id: string;
  };
  distance: {
    en: string;
    id: string;
  };
  imgUrl: string;
  emoji: string;
  fact: (weight: number, isEn: boolean) => string;
  notes: string; // Educational notes for the cosmic object
}

export const planets: Planet[] = [
  {
    id: "moon",
    name: { en: "Moon", id: "Bulan" },
    gravity: 1.62,
    color: "from-slate-400 to-slate-600",
    glow: "shadow-slate-400/40",
    border: "border-slate-200/20 dark:border-slate-400/20",
    bg: "from-slate-900/60 to-slate-800/40",
    description: { en: "Natural Satellite", id: "Satelit Alami" },
    distance: { en: "384,400 km", id: "384.400 km" },
    imgUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg",
    emoji: "",
    fact: (w) => {
      return w < 5
        ? "You weigh like a tiny kitten!"
        : w < 15
        ? "You weigh like a cute rabbit!"
        : "You can leap like an Apollo astronaut in this low gravity!";
    },
    notes: "Orbiting Earth at a safe distance, the Moon causes tides on Earth and stabilizes our planet's axial tilt, which keeps climate seasons relatively stable. It's the only helper celestial body on which humans have walked."
  },
  {
    id: "mercury",
    name: { en: "Mercury", id: "Merkurius" },
    gravity: 3.7,
    color: "from-orange-400 to-orange-600",
    glow: "shadow-orange-400/40",
    border: "border-orange-200/20 dark:border-orange-400/20",
    bg: "from-orange-950/60 to-orange-900/40",
    description: { en: "Terrestrial Planet", id: "Planet Terestrial" },
    distance: { en: "91.7 million km", id: "91.7 juta km" },
    imgUrl: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1634025439/01h97s11p8rgjpngq280xvxwbh.jpg",
    emoji: "",
    fact: (w) => {
      return w < 10
        ? "You are as light as a hamster!"
        : w < 25
        ? "You weigh like a chubby house cat!"
        : "You weigh roughly 38% of your Earth weight!";
    },
    notes: "The smallest and closest planet to the Sun. Due to its thin exosphere, Mercury experiences extreme temperature changes ranging from 430°C in the day to -180°C at night since there's no atmosphere to trap heat."
  },
  {
    id: "venus",
    name: { en: "Venus", id: "Venus" },
    gravity: 8.87,
    color: "from-yellow-400 to-amber-600",
    glow: "shadow-yellow-400/40",
    border: "border-yellow-200/20 dark:border-yellow-400/20",
    bg: "from-yellow-950/60 to-amber-900/40",
    description: { en: "Terrestrial Planet", id: "Planet Terestrial" },
    distance: { en: "41.4 million km", id: "41.4 juta km" },
    imgUrl: "https://media.kompas.tv/library/image/content_article/article_img/20210602203128.jpg",
    emoji: "",
    fact: () => {
      return "Venus is our twin planet! Gravity is very similar, but the air is super hot and acid rains fall.";
    },
    notes: "Venus has a runaway greenhouse effect making it the hottest planet in our solar system. Its rotating direction is opposite to most planets, and its atmospheric pressure is 92 times that of Earth."
  },
  {
    id: "earth",
    name: { en: "Earth", id: "Bumi" },
    gravity: 9.8,
    color: "from-blue-400 to-emerald-500",
    glow: "shadow-blue-400/40",
    border: "border-blue-200/20 dark:border-emerald-400/20",
    bg: "from-blue-950/60 to-emerald-950/40",
    description: { en: "Terrestrial Planet", id: "Planet Terestrial" },
    distance: { en: "0 km", id: "0 km" },
    imgUrl: "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&w=600&q=80",
    emoji: "",
    fact: () => {
      return "Standard gravity. Perfect for keeping our oceans fluid and coffee in our cups!";
    },
    notes: "The only known world harboring life. Its liquid water oceans, active tectonic grid systems, shielding magnetosphere, and gaseous envelope provide a pristine bio-stabilized haven."
  },
  {
    id: "mars",
    name: { en: "Mars", id: "Mars" },
    gravity: 3.71,
    color: "from-red-400 to-red-600",
    glow: "shadow-red-500/40",
    border: "border-red-200/20 dark:border-red-400/20",
    bg: "from-red-950/60 to-red-900/40",
    description: { en: "Terrestrial Planet", id: "Planet Terestrial" },
    distance: { en: "225 million km", id: "225 juta km" },
    imgUrl: "https://imgcdn.espos.id/@espos/images/2012/04/Mars-bagilagi.blogspot.com_.jpg?quality=60",
    emoji: "",
    fact: (w) => {
      return w < 12
        ? "You weigh like a backpack!"
        : "You'd be an exceptional athlete here with 62% lighter load!";
    },
    notes: "Known as the Red Planet due to iron oxide rust dust coating its surface. Mars houses Olympus Mons, the largest volcano in the Solar System, and ancient dry lakebeds that suggest liquid water once ran here."
  },
  {
    id: "jupiter",
    name: { en: "Jupiter", id: "Jupiter" },
    gravity: 24.79,
    color: "from-amber-500 to-orange-700",
    glow: "shadow-amber-500/40",
    border: "border-amber-200/20 dark:border-amber-400/20",
    bg: "from-amber-950/60 to-orange-900/40",
    description: { en: "Jovian Planet", id: "Planet Jovian" },
    distance: { en: "628.7 million km", id: "628.7 juta km" },
    imgUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEizRKnnt-1elBV1RTtPRkB-2V3MmDv7Mi_QGd_oxDl7jfVUH8LDGjsyrVAV_U_0KCdTZh1fHFa2mX2tAEkd57pA1KkgPn4rNcItEAXT6XxiqtHuxl5uAB0tKqZS30uwQMwim73o00JO0hwS/w0/jupiter.jpg",
    emoji: "",
    fact: (w) => {
      return w < 50
        ? "You weigh as much as a fully grown lion!"
        : w < 120
        ? "You've got the weight of a giant gorilla!"
        : "Crushing pressure! You feel as heavy as a family car!";
    },
    notes: "The largest planet in our solar system, custom with over twice the mass of all other planets combined. Jupiter features the giant storm 'Great Red Spot', acts as a cosmic shield, and has dozens of moons like Europa."
  },
  {
    id: "saturn",
    name: { en: "Saturn", id: "Saturn" },
    gravity: 10.44,
    color: "from-yellow-400 to-yellow-600",
    glow: "shadow-yellow-300/40",
    border: "border-yellow-200/20 dark:border-yellow-300/20",
    bg: "from-yellow-950/60 to-yellow-900/40",
    description: { en: "Jovian Planet", id: "Planet Jovian" },
    distance: { en: "1.2 billion km", id: "1.2 miliar km" },
    imgUrl: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
    emoji: "",
    fact: () => {
      return "Saturn is made of gas and is so light, it could float in a giant bathtub helper on Earth!";
    },
    notes: "Renowned for its extensive and highly reflective ring system consisting primarily of water-ice particles and rocky debris. Deep down, Saturn's atmosphere compiles extreme pressures and liquid metal seas."
  },
  {
    id: "uranus",
    name: { en: "Uranus", id: "Uranus" },
    gravity: 8.69,
    color: "from-cyan-400 to-cyan-600",
    glow: "shadow-cyan-400/40",
    border: "border-cyan-200/20 dark:border-cyan-400/20",
    bg: "from-cyan-950/60 to-cyan-900/40",
    description: { en: "Jovian Planet", id: "Planet Jovian" },
    distance: { en: "2.7 billion km", id: "2.7 miliar km" },
    imgUrl: "https://cdnwpedutorenews.gramedia.net/wp-content/uploads/2022/08/05063639/image001-22.jpg",
    emoji: "",
    fact: () => {
      return "This planet rotates sideways! Gravity is slightly lighter, 11% less than Earth.";
    },
    notes: "An icy giant characterized by a unique horizontal axis of rotation, spinning on its side likely due to an ancient collision. It is surrounded by subtle faint rings and a frosty, methane-rich pale blue atmosphere."
  },
  {
    id: "neptune",
    name: { en: "Neptune", id: "Neptunus" },
    gravity: 11.15,
    color: "from-blue-500 to-blue-700",
    glow: "shadow-blue-500/40",
    border: "border-blue-200/20 dark:border-blue-400/20",
    bg: "from-blue-950/60 to-blue-900/40",
    description: { en: "Jovian Planet", id: "Planet Jovian" },
    distance: { en: "4.3 billion km", id: "4.3 miliar km" },
    imgUrl: "https://png.pngtree.com/png-clipart/20230927/original/pngtree-beautiful-planet-neptune-png-image_13147672.png",
    emoji: "",
    fact: () => {
      return "Home to the fastest winds in our solar system reaching up to 2,100 km/h!";
    },
    notes: "Neptune is the most distant planet in our Solar System. Its vibrant deep blue hue stems from atmospheric methane, and it endures supreme supersonic winds blowing up storm centers like the Great Dark Spot."
  },
  {
    id: "sun",
    name: { en: "The Sun", id: "Matahari" },
    gravity: 274.0,
    color: "from-yellow-400 via-orange-500 to-red-600",
    glow: "shadow-orange-500/60",
    border: "border-orange-200/20 dark:border-orange-300/20",
    bg: "from-orange-950/60 to-red-950/40",
    description: { en: "Yellow Dwarf Star (G2V)", id: "Bintang Kurcaci Kuning (G2V)" },
    distance: { en: "149.6 million km", id: "149.6 juta km" },
    imgUrl: "https://cdnwpedutorenews.gramedia.net/wp-content/uploads/2021/11/13131741/lapisan-matahari-810x456.jpg",
    emoji: "",
    fact: (w) => {
      return w < 100
        ? "You weigh as much as an entire racehorse!"
        : "Gravity is immense. Your bones would crumple under your own massive weight!";
    },
    notes: "A massive plasma fusion engine at the center of our solar system, making up 99.8% of its entire matter. Every second, it translates millions of tons of matter directly into dazzling cosmic radiation."
  },
  {
    id: "sirius-a",
    name: { en: "Sirius A", id: "Sirius A" },
    gravity: 200.0,
    color: "from-blue-400 via-blue-500 to-blue-200",
    glow: "shadow-blue-400/60",
    border: "border-blue-200/20 dark:border-blue-300/20",
    bg: "from-blue-950/60 to-slate-905/40",
    description: { en: "Main Sequence Star (A1V)", id: "Bintang Deret Utama (A1V)" },
    distance: { en: "8.6 Light Years", id: "8,6 Tahun Cahaya" },
    imgUrl: "https://static.wikia.nocookie.net/ultra-nasa-fanon/images/e/e9/White_Star.jpg/revision/latest/scale-to-width-down/244?cb=20170511030837",
    emoji: "",
    fact: () => {
      return "20.4x Earth gravity! You'd weigh as much as an African elephant, and your heart would struggle to pump.";
    },
    notes: "The brightest star in the Earth's night sky, Sirius A is twice as massive as our Sun and radiates intensely with white-blue stellar fusion. It forms a binary star sequence together with Sirius B."
  },
  {
    id: "sirius-b",
    name: { en: "Sirius B", id: "Sirius B" },
    gravity: 3700000.0,
    color: "from-slate-400 to-slate-200",
    glow: "shadow-white/40",
    border: "border-slate-200/20 dark:border-white/20",
    bg: "from-slate-900/80 to-slate-950/80",
    description: { en: "White Dwarf (DA2)", id: "Katai Putih (DA2)" },
    distance: { en: "8.6 Light Years", id: "8,6 Tahun Cahaya" },
    imgUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKCgV2fpt_DmX_VDhJ4P1R6yn1EOH5kr8CwI6pUW0C6w&s",
    emoji: "",
    fact: () => {
      return "Incredible density! 370k times gravity reduces humans instantly into microscopic dust particles!";
    },
    notes: "A collapsed star remnant that has packed Earth-sized volume with stellar mass of our Sun. A teaspoon of Sirius B white dwarf matter would register a mass equivalent of a massive cargo cargo ship on Earth."
  }
];
