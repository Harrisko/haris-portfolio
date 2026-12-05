export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  url: string;
};

export const projects: Project[] = [
  {
    id: "cms-website",
    title: "CMS Website",
    description:
      "A content-driven website built with Webflow CMS, featuring structured content and product-focused layouts with a clean and consistent visual presentation.",
    technologies: ["Webflow", "CMS", "Responsive Design"],
    image: "/images/projects/cms-website-clean.webp",
    url: "https://cms-site0.webflow.io/",
  },
  {
    id: "vert-design",
    title: "Vert – Fashion E-commerce Website",
    description:
      "A fashion e-commerce concept designed to showcase clothing collections through elegant visuals and a seamless browsing experience, including a purchase flow where customers can select products and submit their order details.",
    technologies: ["Webflow", "E-commerce", "Responsive Design"],
    image: "/images/projects/vert-design-clean.webp",
    url: "https://vertdesign.webflow.io/",
  },
  {
    id: "portfolio-website",
    title: "Portfolio Website",
    description:
      "A personal portfolio presenting Haris’s Webflow work and services, with a direct invitation to schedule a call.",
    technologies: ["Webflow"],
    image: "/images/projects/portfolio-website-clean.webp",
    url: "https://example-of-portfolio.webflow.io/",
  },
];
