export type ProjectImage = {
  src: string;
  width: number;
  smallerWidths: number[];
  height: number;
  alt: string;
};

export function imageSources({ src, width, smallerWidths }: ProjectImage) {
  return [
    ...smallerWidths.map((size) => ({
      src: src.replace(".webp", `-${size}.webp`),
      width: size,
    })),
    { src, width },
  ];
}

export type Project = {
  id: string;
  title: string;
  category: string;
  role: string;
  description: string;
  note?: string;
  technologies: string[];
  featured: boolean;
  image: ProjectImage;
  mobileImage?: ProjectImage;
  links: {
    live: string;
    repositories: { label: string; href: string }[];
  };
};

export const projects = [
  {
    id: "page-index",
    title: "Page Index",
    category: "Developer Tooling",
    role: "Creator & Developer",
    description:
      "Built a searchable catalogue of nearly 300 commercial landing pages I developed. Automated layout analysis and classification, and built an MCP server that helps coding agents find similar pages by layout, section structure and navigation.",
    technologies: ["TypeScript", "Vite", "Playwright", "Sharp", "MCP"],
    featured: true,
    image: {
      src: "/images/projects/page-index.webp",
      width: 1425,
      smallerWidths: [475, 760, 855, 1140],
      height: 900,
      alt: "Page Index catalogue with search, layout filters and a grid of landing page previews.",
    },
    links: {
      live: "https://yevhenkharchenko.github.io/landing-page-catalogue/",
      repositories: [
        {
          label: "GitHub",
          href: "https://github.com/YevhenKharchenko/landing-page-catalogue",
        },
      ],
    },
  },
  {
    id: "aqua-track",
    title: "AquaTrack",
    category: "Team Project",
    role: "Team Lead & Frontend Developer",
    description:
      "Led frontend and backend teams developing a hydration tracking application. Guided architectural decisions, coordinated daily development and implemented core frontend features, including state management and water intake tracking.",
    technologies: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    featured: true,
    image: {
      src: "/images/projects/aqua-track.webp",
      width: 1440,
      smallerWidths: [480, 832, 1088],
      height: 900,
      alt: "AquaTrack welcome screen with tracker and sign-in buttons beside a photo of a woman drinking water.",
    },
    mobileImage: {
      src: "/images/projects/aqua-track-mobile.webp",
      width: 390,
      smallerWidths: [224],
      height: 844,
      alt: "AquaTrack mobile welcome screen with tracker and sign-in buttons above a photo of a woman drinking water.",
    },
    links: {
      live: "https://aqua-track-front.vercel.app/",
      repositories: [
        {
          label: "Frontend",
          href: "https://github.com/YevhenKharchenko/aqua-track-front",
        },
        {
          label: "Backend",
          href: "https://github.com/TrotskyuYurii/project6-back",
        },
      ],
    },
  },
  {
    id: "admin-dashboard",
    title: "Admin Dashboard",
    category: "Personal Project",
    role: "Full-Stack Developer",
    note: "Demo credentials available in the frontend README.",
    description:
      "Independently developed a full-stack pharmacy management dashboard with inventory and supplier management, order tracking, authentication, server-side filtering and interactive API documentation.",
    technologies: ["React", "Redux Toolkit", "Node.js", "Express", "MongoDB"],
    featured: true,
    image: {
      src: "/images/projects/admin-dashboard.webp",
      width: 1440,
      smallerWidths: [480, 832],
      height: 900,
      alt: "E-Pharmacy products table with a name filter, stock levels, suppliers, prices, and edit and delete controls.",
    },
    links: {
      live: "https://admin-dashboard-orcin-seven.vercel.app/",
      repositories: [
        {
          label: "Frontend",
          href: "https://github.com/YevhenKharchenko/admin-dashboard-front",
        },
        {
          label: "Backend",
          href: "https://github.com/YevhenKharchenko/admin-dashboard-back",
        },
      ],
    },
  },
  {
    id: "bee-and-hornet",
    title: "Bee and Hornet",
    category: "Commercial Project",
    role: "Frontend Developer",
    description:
      "Implemented the shopping cart and Redux state management for a commercial honey storefront as part of a team of seven developers.",
    technologies: ["React", "Redux", "Swiper"],
    featured: false,
    image: {
      src: "/images/projects/bee-and-hornet.webp",
      width: 960,
      smallerWidths: [384, 720],
      height: 596,
      alt: "Ukrainian honey storefront with a honeycomb, a honey dipper and a yellow hexagonal order button.",
    },
    links: {
      live: "https://hhoney.netlify.app/",
      repositories: [
        {
          label: "GitHub",
          href: "https://github.com/z9877969/honey_front",
        },
      ],
    },
  },
  {
    id: "petlove",
    title: "PetLove",
    category: "Personal Project",
    role: "Frontend Developer",
    description:
      "Translated a detailed visual design into a responsive pet platform featuring multi-criteria filtering, authentication, complex forms, image uploads and pet registration.",
    technologies: ["React", "Redux Toolkit", "React Hook Form", "Cloudinary"],
    featured: false,
    image: {
      src: "/images/projects/petlove.webp",
      width: 960,
      smallerWidths: [384, 720],
      height: 606,
      alt: "PetLove search filters above listings for a capuchin monkey, a Sphynx cat and a golden retriever puppy.",
    },
    links: {
      live: "https://petlove-mu.vercel.app/",
      repositories: [
        {
          label: "GitHub",
          href: "https://github.com/YevhenKharchenko/petlove",
        },
      ],
    },
  },
  {
    id: "learn-lingo",
    title: "Learn Lingo",
    category: "Personal Project",
    role: "Frontend Developer",
    description:
      "Developed a language-learning platform with teacher discovery, advanced filtering, authenticated accounts, persistent favorites and trial lesson booking.",
    technologies: ["React", "Redux Toolkit", "Firebase"],
    featured: false,
    image: {
      src: "/images/projects/learn-lingo.webp",
      width: 960,
      smallerWidths: [384, 720],
      height: 606,
      alt: "Learn Lingo teacher profiles with hourly rates, ratings and filters for language, level and price.",
    },
    links: {
      live: "https://learn-lingo-phi.vercel.app/",
      repositories: [
        {
          label: "GitHub",
          href: "https://github.com/YevhenKharchenko/learn-lingo",
        },
      ],
    },
  },
] satisfies Project[];
