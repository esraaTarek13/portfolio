import { useTranslation } from "react-i18next";
import TitleBlock from "../molecules/TitleBlock";
import SkillsCard from "./SkillsCard";
import EducationCard from "./EducationCard";
import ExperienceCard from "./ExperienceCard";

export default function ResumeSection() {
  const { t } = useTranslation();
  return (
    <section id="resume" aria-labelledby="resume-title">
      <TitleBlock
        wrapper="header"
        id="resume-title"
        badge={t("resume.eyebrow")}
        title={t("resume.title")}
        className="mb-10 md:mb-12"
        badgeClassName="mb-3"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
        <div className="space-y-5">
          <ExperienceCard />
          <EducationCard />
        </div>
        <SkillsCard />
      </div>
    </section>
  );
}
