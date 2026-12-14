import bookOfBusinessVideo from "../assets/images/book-of-business/card-clip.mp4";
import salesCompVideo from "../assets/images/sales-compensation/card-clip.mp4";
import ninersCard from "../assets/images/49ers/card-phone.webp";
import STEMForKidsCard from "../assets/images/stem-for-kids/hero.png";
import studentEngagementCard from "../assets/images/student-engagement/hero.png";
import pathwayCard from "../assets/images/pathway-initiative/hero.png";

const projects = [
  {
    path: "book-of-business",
    client: "Global and U.S. Surety Provider",
    title: "Book of Business",
    tagline:
      "Designed a self-service bond management experience that helps insurance agencies find, track, and manage surety bonds without relying on the service center.",
    panel: "#FFF2B8",
    accent: "#FFD000",
    cardImageAlt: "Book of Business web app",
    cardVideo: bookOfBusinessVideo,
    featured: true,
  },
  {
    path: "sales-compensation",
    comingSoon: true,
    client: "Enterprise Telecommunications",
    title: "Rate Planner",
    tagline:
      "Independently developed an AI-assisted compensation planning concept, from process discovery to a stakeholder-reviewed prototype planned for development.",
    panel: "#e8eef6",
    accent: "#067AB4",
    cardImageAlt: "Compensation planning prototype: the AI agent proposes new rates in the rate table",
    cardVideo: salesCompVideo,
    cardFrame: "browser",
    featured: true
  },
];

export const moreProjects = [
   {
    path: "49ers",
    client: "San Francisco 49ers",
    title: "Faithful to the Bay",
    tagline:
      "A stadium app concept built around six very different kinds of fans, both on game day and year-round.",
    panel: "#f5ece8",
    accent: "#AA0000",
    cardImage: ninersCard,
    cardImageAlt: "Faithful to the Bay app on a phone, cycling through player screens",
    cardPhone: true,
  },
  {
    path: "pathway-initiative",
    client: "Nonprofit · Develop for Good",
    title: "The Pathway Initiative",
    tagline:
      "Redesigning a nonprofit's website to turn visitors into donors and mentors.",
    panel: "#e1f2ec",
    accent: "#0A7CFF",
    cardImage: pathwayCard,
    cardImageAlt: "The Pathway Initiative website on a laptop and phone",
  },
  {
    path: "student-engagement",
    comingSoon: true,
    client: "Penn State · Capstone, redesigned",
    title: "Student Engagement Network",
    tagline:
      "Redesigned my 2020 capstone, a portal that helps Penn State students find groups, events and opportunities, as a mobile and web app.",
    panel: "#E3F1F3",
    accent: "#1E407C",
    cardImage: studentEngagementCard,
    cardImageAlt: "Student Engagement Network home screen on web and mobile",
  },
  {
    path: "stem-for-kids",
    client: "Academic Project",
    title: "STEM For Kids",
    tagline:
      "A mobile app concept that personalizes STEM learning for K–12 students, from research and wireframes to high-fidelity designs.",
    panel: "#ecebf5",
    accent: "#251C51",
    cardImage: STEMForKidsCard,
    cardImageAlt: "STEM For Kids mobile app design",
  },
];

// Home's selected projects first, then the extra ones
export const allProjects = [...projects, ...moreProjects];

export default projects;
