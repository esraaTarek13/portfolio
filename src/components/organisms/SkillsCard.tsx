import { useId } from "react";
import { useTranslation } from "react-i18next";
import { LuLayers } from "react-icons/lu";
import { skillGroups } from "@/config/skills";
import Card from "../atoms/Card";
import Chip from "../atoms/Chip";
import Paragraph from "../atoms/Paragraph";
import CardHeader from "../molecules/CardHeader";

export default function SkillsCard() {
  const { t } = useTranslation();
  const titleId = useId();

  return (
    <Card aria-labelledby={titleId}>
      <CardHeader
        id={titleId}
        title={t("resume.skills.title")}
        icon={LuLayers}
      />

      {skillGroups.map(({ key, icon: Icon, skills }) => {
        const label = t(`resume.skills.groups.${key}`);

        return (
          <div
            key={key}
            className="space-y-2.5 px-5 py-3.5 border-b border-line last:border-b-0"
          >
            <Paragraph
              variant="small"
              className="min-w-fit text-text flex items-center gap-2"
            >
              <Icon aria-hidden="true" className="size-4 text-accent" />
              {label}
            </Paragraph>

            <ul
              role="list"
              aria-label={label}
              className="flex gap-1.5 flex-wrap"
            >
              {skills.map((skill) => (
                <Chip key={skill}>{skill}</Chip>
              ))}
            </ul>
          </div>
        );
      })}
    </Card>
  );
}
