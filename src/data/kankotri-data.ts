export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface KankotriProject {
  id: "priya-anup" | "sagar-invitation";
  title: string;
  gujaratiTitle: string;
  subtitle: string;
  liveUrl: string;
  category: string;
  themeName: string;
  summary: string;
  fonts: string[];
  palette: ColorSwatch[];
  highlights: string[];
  previewColors: {
    bg: string;
    card: string;
    accent: string;
    cream: string;
    textDark: string;
  };
  couple: {
    bride: string;
    groom: string;
    date: string;
    venue: string;
    blessing: string;
  };
}

export const KANKOTRI_PROJECTS: KankotriProject[] = [
  {
    id: "priya-anup",
    title: "Priya & Anupkumar",
    gujaratiTitle: "ચિ. પ્રિયા અને ચિ. અનુપકુમાર",
    subtitle: "Royal Wine, Rose & Ivory Storybook Kankotri",
    liveUrl: "https://priya-anup-wedding-card.vercel.app/",
    category: "Storybook Scroll Edition",
    themeName: "Royal Wine & Warm Paper",
    summary:
      "A mobile-first 460px storybook Kankotri alternating between deep wine-ink scenes and warm ivory paper panels joined by scalloped seams, diamond rules, and bespoke Gujarati wedding motifs.",
    fonts: ["Noto Serif Gujarati", "Noto Sans Gujarati"],
    palette: [
      { name: "Deep Ink", hex: "#2a0e1b" },
      { name: "Royal Wine", hex: "#7a1f3d" },
      { name: "Rose Accent", hex: "#d9738b" },
      { name: "Antique Gold", hex: "#e6c58f" },
      { name: "Warm Paper", hex: "#fbf3ea" },
    ],
    highlights: [
      "Scallop-seamed dark & paper scene transitions",
      "Custom Ganesha, Hast Melap, Shehnai & Band-Baja motifs",
      "Authentic Gujarati Kankotri rituals & family invitation",
      "Interactive event timeline & Google Maps venue links",
    ],
    previewColors: {
      bg: "#2a0e1b",
      card: "#431a2e",
      accent: "#e6c58f",
      cream: "#fbf3ea",
      textDark: "#3b1626",
    },
    couple: {
      bride: "Priya",
      groom: "Anupkumar",
      date: "29 January 2027 • Friday",
      venue: "Panchal Parivar Mandap, Gujarat",
      blessing: "શ્રી ગણેશાય નમઃ • શુભવિવાહ",
    },
  },
  {
    id: "sagar-invitation",
    title: "Sagar Royal Heritage",
    gujaratiTitle: "શુભ લગ્ન આમંત્રણ",
    subtitle: "Multi-Theme Emerald, Gold & Haveli Experience",
    liveUrl: "https://sagar-invitation.vercel.app/",
    category: "Interactive Multi-Theme Suite",
    themeName: "Royal Emerald & 8 Heritage Palettes",
    summary:
      "An opulent digital wedding experience featuring a theatrical welcome curtain, ambient shehnai music toggle, live 8-theme palette switcher, and handcrafted haveli, jharokha, and marigold toran art.",
    fonts: ["Great Vibes", "Noto Serif Gujarati", "Noto Sans Gujarati"],
    palette: [
      { name: "Royal Emerald", hex: "#0f2a24" },
      { name: "Emerald Card", hex: "#17382f" },
      { name: "Imperial Gold", hex: "#e6c27a" },
      { name: "Heritage Cream", hex: "#f6f1e4" },
      { name: "Lotus Petal", hex: "#f2a7b5" },
    ],
    highlights: [
      "Theatrical welcome curtain & background music toggle",
      "Live 8-theme switcher (Emerald, Maroon, Peacock, Ivory...)",
      "Bespoke Jharokha Ganesh, Mandap & Brass Diya art",
      "Live wedding countdown, Nimantrak & Blessings sections",
    ],
    previewColors: {
      bg: "#0f2a24",
      card: "#17382f",
      accent: "#e6c27a",
      cream: "#f6f1e4",
      textDark: "#1c2b25",
    },
    couple: {
      bride: "Royal",
      groom: "Sagar",
      date: "Auspicious Muhurat • Winter 2026",
      venue: "Heritage Haveli & Mandap Grounds",
      blessing: "વક્રતુંડ મહાકાય • શુભ લગ્ન",
    },
  },
];

export interface HeritageTheme {
  id: string;
  name: string;
  bg: string;
  card: string;
  accent: string;
  cream: string;
  badge: string;
}

export const HERITAGE_THEMES: HeritageTheme[] = [
  {
    id: "wine",
    name: "Royal Wine",
    bg: "#2a0e1b",
    card: "#431a2e",
    accent: "#e6c58f",
    cream: "#fbf3ea",
    badge: "Priya & Anup",
  },
  {
    id: "emerald",
    name: "Royal Emerald",
    bg: "#0f2a24",
    card: "#17382f",
    accent: "#e6c27a",
    cream: "#f6f1e4",
    badge: "Sagar Default",
  },
  {
    id: "maroon",
    name: "Kundan Maroon",
    bg: "#2c0d16",
    card: "#3e1420",
    accent: "#e8c57c",
    cream: "#faf3ea",
    badge: "Heritage",
  },
  {
    id: "peacock",
    name: "Peacock Sapphire",
    bg: "#0e1c32",
    card: "#162a47",
    accent: "#ecc982",
    cream: "#f8f4eb",
    badge: "Royal Blue",
  },
  {
    id: "plum",
    name: "Velvet Plum",
    bg: "#291322",
    card: "#3a1c30",
    accent: "#ecc48b",
    cream: "#fbf4f0",
    badge: "Evening",
  },
  {
    id: "ivory",
    name: "Udaipur Ivory",
    bg: "#f5ecdc",
    card: "#fdf9f1",
    accent: "#8c5f18",
    cream: "#2b1e14",
    badge: "Daylight",
  },
];

export const CLIENT_REVIEWS = [
  {
    name: "Panchal Family",
    location: "Ahmedabad, India",
    template: "Royal Wine & Paper",
    quote:
      "Every guest from Gujarat to London opened our Priya & Anup digital Kankotri with awe. The scalloped ivory pages and Gujarati typography felt like holding a real royal card.",
    rating: 5,
  },
  {
    name: "Gohel Parivar",
    location: "Rajkot & Mumbai",
    template: "Royal Emerald Heritage",
    quote:
      "The curtain reveal, shehnai music, and live theme switcher made our invitation unforgettable. Relatives loved checking the countdown and venue map on their tablets and phones.",
    rating: 5,
  },
  {
    name: "Mehta & Patel Families",
    location: "London, UK",
    template: "Peacock Sapphire Edition",
    quote:
      "Sharing one link across 400+ WhatsApp guests saved us weeks of coordination. The animations feel silky smooth on iPad, iPhone, and desktop alike.",
    rating: 5,
  },
  {
    name: "Desai Wedding",
    location: "New Jersey, USA",
    template: "Kundan Maroon Suite",
    quote:
      "Finally a studio that understands both authentic Gujarati Sanskruti and modern interactive invitations. Worth every penny for our destination wedding.",
    rating: 5,
  },
  {
    name: "Shah Parivar",
    location: "Surat, India",
    template: "Udaipur Ivory Daylight",
    quote:
      "Our elders loved the Ganesha & Hast Melap motifs, while our friends couldn't stop talking about the smooth scroll animations and instant Google Maps pins.",
    rating: 5,
  },
];

export const CRAFT_STEPS = [
  {
    step: "01",
    title: "Select Heritage Theme",
    desc: "Pick from Royal Wine, Emerald, Peacock, or custom color palettes tailored to your wedding attire & mandap decor.",
  },
  {
    step: "02",
    title: "Curate Couple & Family Story",
    desc: "Share your Muhurat timings, Nimantrak names, Gujarati or English blessings, and venue coordinates.",
  },
  {
    step: "03",
    title: "Bespoke Art & Animation",
    desc: "We craft custom illustrations, curtain reveals, music toggles, and delightful micro-interactions.",
  },
  {
    step: "04",
    title: "Global Launch & WhatsApp Share",
    desc: "Receive your blazing-fast personal wedding link ready for phones, tablets, and desktops worldwide.",
  },
];
