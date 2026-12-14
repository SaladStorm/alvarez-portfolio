import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa6";
import { PiMicrosoftOutlookLogoFill } from "react-icons/pi";

export const contactLinks = [
  { id: 1, label: "GitHub", href: "https://github.com/SaladStorm",
    icon: FaGithub, hover: "hover:text-slate-500", external: true },
  { id: 2, label: "LinkedIn", href: "https://www.linkedin.com/in/akeem-alvarez-052519382/",
    icon: FaLinkedin, hover: "hover:text-blue-600", external: true },
  { id: 3, label: "Instagram", href: "https://www.instagram.com/saladstorm/",
    icon: FaInstagram, hover: "hover:text-pink-500", external: true },
  { id: 4, label: "Facebook", href: "https://www.facebook.com/Salad.Storm",
    icon: FaFacebook, hover: "hover:text-blue-500", external: true },
  { id: 5, label: "Outlook", href: "mailto:abalvarez@student.apc.edu.ph",
  icon: PiMicrosoftOutlookLogoFill, hover: "hover:text-sky-600", external: false },
];

export const skills = [
  { id: 1, name: "HTML & CSS" },
  { id: 2, name: "JavaScript" },
  { id: 3, name: "React" },
  { id: 4, name: "Python"},
];

export const projects = [
  { id: 1, title: "USERDES", category: "Design",
    description: "Tracking app made with Figma Make.", tags: ["Figma"], link: "https://www.figma.com/make/3RWBicsiKIsSX3Pin7WEHf/Cineaste?t=xjJuXoEMqeOomZMK-1" },
  { id: 2, title: "Currency Converter", category: "Java",
    description: "A simple currency converter application made in Java.", tags: ["Java"], link: "https://github.com/SaladStorm/The-Ghost-Project-Finals" },
];