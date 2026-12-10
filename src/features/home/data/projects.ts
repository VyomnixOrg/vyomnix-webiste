export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  preview: "trailmaker" | "website" | "mobile" | "workshop" | "vinyas";
  image?: string;
  imageAlt?: string;
  href?: string;
  linkLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "trailmaker",
    name: "Trailmaker",
    category: "Education consultancy",
    description:
      "A responsive consultancy website that helps prospective students explore study destinations, education services, and enquiry options.",
    tags: ["Website", "Education"],
    preview: "trailmaker",
    href: "https://www.trailmakerchadanichowk.com.np/",
    linkLabel: "Visit website",
  },
  {
    id: "standard-interior",
    name: "Standard Interior",
    category: "Interior design",
    description:
      "A website showcasing interior and exterior services, project photography, and company information in a clear, responsive layout.",
    tags: ["Website", "Design studio"],
    preview: "website",
    image: "/projects/standard-interior.webp",
    imageAlt: "Standard Interior website showcasing the studio’s interior design work",
    href: "https://standardinterior.com.np",
    linkLabel: "Visit website",
  },
  {
    id: "nipponbashi",
    name: "NipponBashi",
    category: "Japanese language institute",
    description:
      "An institute website bringing Japanese language courses, study pathways, and focused enquiry flows together for prospective students.",
    tags: ["Website", "Education"],
    preview: "website",
    image: "/projects/nipponbashi.webp",
    imageAlt: "NipponBashi website presenting Japanese language courses and pathways",
    href: "https://nipponbashi.com.np",
    linkLabel: "Visit website",
  },
  {
    id: "gadibazar",
    name: "GadiBazar",
    category: "Vehicle marketplace",
    description:
      "A vehicle marketplace connecting vehicle discovery, listings, verification, auctions, and exchange enquiries in one platform.",
    tags: ["Web app", "Vehicle marketplace"],
    preview: "website",
    image: "/projects/gadibazar.webp",
    imageAlt: "GadiBazar vehicle marketplace interface from a local application preview",
    href: "https://gadibazar.vyomnix.com",
    linkLabel: "Visit website",
  },
  {
    id: "ghosttag",
    name: "GhostTag",
    category: "Social mobile app",
    description:
      "A social app built around temporary rooms and real-time conversations, with a deliberately small public identity.",
    tags: ["Mobile app", "Real-time chat"],
    preview: "mobile",
    image: "/projects/ghosttag.webp",
    imageAlt: "GhostTag room creation and joining interface shown in a browser preview",
    href: "https://play.google.com/store/apps/details?id=com.ghosttag&hl=en-US",
    linkLabel: "View on Google Play",
  },
  {
    id: "pocket-workshop",
    name: "Pocket Workshop",
    category: "Puzzle game",
    description:
      "A portrait puzzle game where players route materials, repair everyday objects, and restore a town one workshop at a time.",
    tags: ["Game development", "Android"],
    preview: "workshop",
    image: "/projects/pocket-puzzle.webp",
    imageAlt: "Pocket Workshop gameplay with coloured material routes and processing stations",
  },
  {
    id: "vinyas",
    name: "Vinyas",
    category: "Vyomnix CMS",
    description:
      "Our content management system for managing and publishing website content from one workspace, with both web and mobile apps.",
    tags: ["CMS", "Web app", "Mobile app"],
    preview: "vinyas",
    href: "https://vinyas.vyomnix.com",
    linkLabel: "Explore Vinyas",
  },
];
