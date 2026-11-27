import type { IconType } from "react-icons";
import {
  LuCodeXml,
  LuComponent,
  LuDatabase,
  LuTextCursorInput,
  LuWrench,
  LuAccessibility,
} from "react-icons/lu";
import type en from "@/i18n/locales/en.json";

export type SkillGroupKey = keyof typeof en.resume.skills.groups;

interface SkillGroup {
  key: SkillGroupKey;
  icon: IconType;
  skills: readonly string[];
}

export const skillGroups: SkillGroup[] = [
  {
    key: "languages",
    icon: LuCodeXml,
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript"],
  },
  {
    key: "frameworks",
    icon: LuComponent,
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "Radix UI",
      "next-intl",
      "react-i18next",
    ],
  },
  {
    key: "stateData",
    icon: LuDatabase,
    skills: ["Zustand", "Context API", "TanStack Query", "Axios"],
  },
  {
    key: "forms",
    icon: LuTextCursorInput,
    skills: ["React Hook Form", "Formik", "Zod", "Yup"],
  },
  {
    key: "tools",
    icon: LuWrench,
    skills: ["Git", "GitHub", "Figma", "Postman", "Vercel", "VS Code"],
  },
  {
    key: "practices",
    icon: LuAccessibility,
    skills: [
      "Responsive Design",
      "Mobile-First",
      "Protected Routes",
      "Role-Based Access Control",
      "Web Accessibility",
      "Performance Optimization",
    ],
  },
];
