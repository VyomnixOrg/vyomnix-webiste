import type { ProjectScreenshot } from "@/common/components/ui/project-gallery";

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  preview: "trailmaker" | "website" | "mobile" | "workshop" | "vinyas";
  screenshots?: ProjectScreenshot[];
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
    screenshots: [
      {
        src: "/projects/trailmaker-live.png",
        alt: "Trailmaker Consultancy live education consultancy website",
        width: 1440,
        height: 1000,
        kind: "web",
      },
    ],
  },
  {
    id: "standard-interior",
    name: "Standard Interior",
    category: "Interior design",
    description:
      "A website showcasing interior and exterior services, project photography, and company information in a clear, responsive layout.",
    tags: ["Website", "Design studio"],
    preview: "website",
    image: "/projects/standard-interior-live.png",
    imageAlt:
      "Standard Interior website showcasing the studio’s interior design work",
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
    image: "/projects/nipponbashi-live.png",
    imageAlt:
      "NipponBashi website presenting Japanese language courses and pathways",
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
    image: "/projects/gadibazar-live.png",
    imageAlt:
      "GadiBazar vehicle marketplace interface from a local application preview",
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
    href: "https://play.google.com/store/apps/details?id=com.ghosttag&hl=en-US",
    linkLabel: "View on Google Play",
    screenshots: [
      {
        src: "/projects/ghosttag-join.jpeg",
        alt: "GhostTag mobile join-room screen",
        width: 738,
        height: 1600,
        kind: "mobile",
      },
      {
        src: "/projects/ghosttag-rooms.jpeg",
        alt: "GhostTag mobile list of current rooms and sharing controls",
        width: 738,
        height: 1600,
        kind: "mobile",
      },
      {
        src: "/projects/ghosttag-chat.jpeg",
        alt: "GhostTag mobile room conversation and message composer",
        width: 720,
        height: 1600,
        kind: "mobile",
      },
    ],
  },
  {
    id: "pocket-workshop",
    name: "Pocket Workshop",
    category: "Puzzle game",
    description:
      "A portrait puzzle game where players route materials, repair everyday objects, and restore a town one workshop at a time.",
    tags: ["Game development", "Android", "Live on Google Play"],
    preview: "workshop",
    image: "/projects/pocket-puzzle.webp",
    imageAlt:
      "Pocket Workshop gameplay with coloured material routes and processing stations",
    screenshots: [
      {
        src: "/projects/pocket-workshop-gameplay.png",
        alt: "Pocket Workshop Garden gate puzzle with material routes and processing stations",
        width: 432,
        height: 901,
        kind: "mobile",
      },
      {
        src: "/projects/pocket-workshop-town.png",
        alt: "Pocket Workshop town progression and repair menu in a desktop test build",
        width: 510,
        height: 1015,
        kind: "mobile",
      },
      {
        src: "/projects/pocket-workshop-decorate.png",
        alt: "Pocket Workshop town decoration collection in a desktop test build",
        width: 511,
        height: 1020,
        kind: "mobile",
      },
    ],
    href: "https://play.google.com/store/apps/details?id=com.pocketworkshop.game",
    linkLabel: "Get it on Google Play",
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
    screenshots: [
      {
        src: "/projects/vinyas-live.png",
        alt: "Vinyas live CMS website and publishing platform",
        width: 1440,
        height: 1000,
        kind: "web",
      },
      {
        src: "/projects/vinyas-web.png",
        alt: "Vinyas web CMS overview with content models, enquiries, and publishing tools",
        width: 1887,
        height: 948,
        kind: "web",
      },
      {
        src: "/projects/vinyas-home.png",
        alt: "Vinyas mobile home with website preview, content statistics, and quick actions",
        width: 343,
        height: 720,
        kind: "mobile",
      },
      {
        src: "/projects/vinyas-content.png",
        alt: "Vinyas mobile content studio listing website content models",
        width: 343,
        height: 718,
        kind: "mobile",
      },
      {
        src: "/projects/vinyas-notices.png",
        alt: "Vinyas mobile notices with draft and published announcements",
        width: 340,
        height: 715,
        kind: "mobile",
      },
    ],
  },
];
