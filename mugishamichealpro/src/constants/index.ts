import lolo from "../assets/lolo.png";
import hostel from "../assets/hostel.png";
import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  jobit,
  threejs,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services: TService[] = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Ai Automation Work Flows",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
  {
    title: "Web development",
    companyName: "",
    icon: starbucks,
    iconBg: "#383E56",
    date: "",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
    ],
  },
  {
    title: "Backend development",
    companyName: "",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
    ],
  },
  {
    title: "Ai automation",
    companyName: "",
    icon: shopify,
    iconBg: "#383E56",
    date: "",
    points: [
      "Creating Ai workflows Using n8n",
     
    ],
  },
  {
    title: "Full stack Developer",
    companyName: "",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
    ],
  },
];


const projects: TProject[] = [
  {
    name: "Hostel Management System",
    description:
      "Web-based platform that allows users to search, book, and manage hostel from various providers, providing a convenient and efficient solution for hostel needs.",
    tags: [
      {
        name: "Php",
        color: "blue-text-gradient",
      },
      {
        name: "Mysql",
        color: "green-text-gradient",
      },
      {
        name: "CodeIgniter",
        color: "pink-text-gradient",
      },
    ],
    image: hostel,
    sourceCodeLink: "https://github.com/WaridN254/hostel",
  },
  {
    name: "AI Based Job Finder Web Application",
    description:
      "Web application that enables users to search for job openings and it has an automatic resume parse configured with the cohere ai api to get the user's skills and experience and view estimated salary ranges for positions, and locate available jobs based on their current location.",
     
    tags: [
      {
        name: "C#",
        color: "blue-text-gradient",
      },
      {
        name: "Bootstrap",
        color: "green-text-gradient",
      },
      {
        name: "Asp.net MVC",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    sourceCodeLink: "https://github.com/WaridN254/Job-Finder-Project",
  },
  {
    name: "Mobile Menu Restaurant",
    description:
      "A fully responsive mobile navigation system designed for seamless browsing on smaller screens. The menu adapts to smartphones and tablets using a clean hamburger icon that expands into an intuitive navigation panel. It ensures a clutter-free layout while providing quick, touch-friendly access to all key pages. Built with accessibility and responsiveness in mind, the mobile menu enhances user experience by making navigation smooth, simple, and consistent across devices.",
    tags: [
      {
        name: "TypeScript",
        color: "blue-text-gradient",
      },
      {
        name: "React",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind CSS",
        color: "pink-text-gradient",
      },
    ],
    image: lolo,
    sourceCodeLink: "https://github.com/WaridN254/mobilemenu",
  },
];

export { services, technologies, experiences, projects };
