export const EMAIL = "kv.alegrado@gmail.com";
export const GITHUB_URL = "https://github.com/estudyantengtamad";
export const LINKEDIN_URL = "https://www.linkedin.com/in/karl-alegrado-679811242/";
export const RESUME_URL = "/resume.pdf"; // TODO: Add resume.pdf to public/
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/TODO_YOUR_FORM_ID"; // TODO: Replace with your Formspree form endpoint

// TODO: Update with what you are currently building
export const CURRENTLY_BUILDING = "TODO: Add what you are currently building";

export function copyEmailToClipboard(onShowToast) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(EMAIL).then(
      () => onShowToast("Email copied."),
      () => onShowToast("Could not copy email to clipboard.")
    );
  } else {
    onShowToast("Clipboard not accessible in this browser.");
  }
}

export function downloadVCard(onShowToast) {
  try {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "FN:KARL VINCENT ALEGRADO",
      "TITLE:Full-stack Programmer & Prompt Engineer",
      `EMAIL;TYPE=INTERNET:${EMAIL}`,
      `URL:${GITHUB_URL}`,
      `URL:${LINKEDIN_URL}`,
      "NOTE:Champion - Application | TechFest ICT Exposition, STI College Fairview (March 16, 2019) - Senior high thesis",
      "END:VCARD"
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "contact.vcf";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 100);
    onShowToast("Contact card saved.");
  } catch (err) {
    onShowToast("Contact-card download isn't available in this view — email me instead.");
  }
}

export const CHANNELS = [
  { id: 0, code: "00", hash: "index", name: "INDEX", label: "00 Index" },
  { id: 1, code: "01", hash: "thesis", name: "CHAMPION THESIS", label: "01 Champion thesis" },
  { id: 2, code: "02", hash: "skills", name: "SKILLSET", label: "02 Skillset" },
  { id: 3, code: "03", hash: "work", name: "WORK", label: "03 Work" },
  { id: 4, code: "04", hash: "profile", name: "PROFILE", label: "04 Profile" },
  { id: 5, code: "05", hash: "contact", name: "CONTACT", label: "05 Contact" }
];

export function getChannelFromHash() {
  if (typeof window === "undefined") return 0;
  const h = (window.location.hash || "").replace(/^#/, "").toLowerCase();
  const found = CHANNELS.find((ch) => ch.hash === h);
  return found ? found.id : 0;
}

export const PROJECTS = [
  {
    idx: "001",
    title: "School appointment booking system",
    tags: ["Award", "Web"],
    responsive: true,
    desc: "Senior high thesis — school appointment booking system. Champion — Application at TechFest ICT Exposition, STI College Fairview (March 16, 2019). Slot generation, conflict guard, queueing and reference codes, written from scratch.",
    meta: "CHAMPION · 2019 / OPEN CHANNEL 01 →",
    isChampionJump: true,
    type: "award",
    stack: ["Git" /* TODO: add remaining stack, e.g. "PHP", "MySQL", "JavaScript" */],
    role: "", // TODO: add your role (e.g. "Lead developer")
    repo: "", // TODO: add repo URL if public, or leave empty
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/thesis-1.webp",
      "/images/projects/thesis-2.webp"
    ]
  },
  {
    idx: "002",
    title: "Butuan Ground Zero Pickleball Yard",
    tags: ["Web"],
    responsive: true,
    desc: "Client deployment for Ground Zero Pickleball Yard in Butuan, powered by the Pickle Legends platform. Includes player login/sign-up, verified skill tiers, ELO rating, and battle record tracking.",
    meta: "WEB · CLIENT DEPLOY / VISIT SITE ↗",
    link: "https://bxugroundzero.vercel.app/home",
    type: "web",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "Python", "Git"],
    role: "", // TODO: add your role
    repo: "", // TODO: add repo URL if public
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/ground-zero-1.webp",
      "/images/projects/ground-zero-2.webp"
    ]
  },
  {
    idx: "003",
    title: "Pickle Legends",
    tags: ["Web"],
    responsive: true,
    desc: "Pickleball competition and auth platform (deployed for clients like Butuan Ground Zero Pickleball Yard). Features Google Sign-In, direct login/sign-up, verified skill tiers, ELO rating, and saved player profiles.",
    meta: "WEB · PLATFORM / VISIT SITE ↗",
    link: "https://pickle-legends.vercel.app/",
    type: "web",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "Google Sign-In", "Git" /* TODO: add backend/db */],
    role: "", // TODO: add your role
    repo: "", // TODO: add repo URL if public
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/pickle-legends-1.webp",
      "/images/projects/pickle-legends-2.webp"
    ]
  },
  {
    idx: "004",
    title: "Lifting Zone Obrero",
    tags: ["Web"],
    responsive: true,
    desc: "Storefront for authentic supplements, architectural iron, and commercial gym equipment in Butuan City, featuring nationwide door-to-door shipping and same-day local delivery.",
    meta: "WEB · E-COMMERCE / VISIT SITE ↗",
    link: "https://liftingzonebutuan.vercel.app/",
    type: "web",
    stack: ["Next.js", "React", "Tailwind CSS", "JavaScript", "Git"],
    role: "", // TODO: add your role
    repo: "", // TODO: add repo URL if public
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/lifting-zone-1.webp",
      "/images/projects/lifting-zone-2.webp"
    ]
  },
  {
    idx: "005",
    title: "Karlsthetics Fitness",
    tags: ["Web"],
    responsive: true,
    desc: "Evidence-based online fitness coaching site for training, nutrition, and body composition programming, with client highlights, credentials, and a coaching application flow.",
    meta: "WEB · COACHING / VISIT SITE ↗",
    link: "https://karlstheticsfitness.vercel.app/",
    type: "web",
    stack: ["HTML", "Tailwind CSS", "Git" /* TODO: add JS/backend if used */],
    role: "", // TODO: add your role
    repo: "", // TODO: add repo URL if public
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/karlsthetics-1.webp",
      "/images/projects/karlsthetics-2.webp"
    ]
  },
  {
    idx: "006",
    title: "Kitty's Finds",
    tags: ["Web"],
    responsive: true,
    desc: "Coquette and fairycore aesthetic fashion storefront — a full e-commerce build with a distinct visual identity from catalog to checkout.",
    meta: "WEB · E-COMMERCE / VISIT SITE ↗",
    link: "https://kittyfindsintl.vercel.app/",
    type: "web",
    stack: ["React", "JavaScript", "Git" /* TODO: add CSS/backend */],
    role: "", // TODO: add your role
    repo: "", // TODO: add repo URL if public
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/kittys-finds-1.webp",
      "/images/projects/kittys-finds-2.webp"
    ]
  },
  {
    idx: "007",
    title: "ECA",
    tags: ["Mobile"],
    responsive: false,
    desc: "Mobile app project — brand and splash experience shown here, with build updates posted on Instagram.",
    meta: "MOBILE APP / @ECAAPP ↗",
    link: "https://www.instagram.com/ecaapp/",
    type: "mobile",
    stack: ["Android Studio", "Java", "XML", "Git"],
    role: "", // TODO: add your role
    repo: "", // TODO: add repo URL if public
    screenshots: [
      // TODO: add real screenshots to public/images/projects/
      "/images/projects/eca-1.webp",
      "/images/projects/eca-2.webp"
    ]
  }
];
