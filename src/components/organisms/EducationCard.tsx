import { useId } from "react";
import { useTranslation } from "react-i18next";
import { PiGraduationCapBold } from "react-icons/pi";
import Card from "../atoms/Card";
import Paragraph from "../atoms/Paragraph";
import CardHeader from "../molecules/CardHeader";
import TimelineEntry from "../molecules/TimelineEntry";

export default function EducationCard() {
  const { t } = useTranslation();
  const titleId = useId();
  const items = t("resume.education.items", { returnObjects: true });

  return (
    <Card aria-labelledby={titleId}>
      <CardHeader
        id={titleId}
        title={t("resume.education.title")}
        icon={PiGraduationCapBold}
      />

      <ol role="list" className="px-5 mt-3.5">
        {items.map(({ title, institution, period, description, meta }) => (
          <TimelineEntry
            key={`${institution}-${title}`}
            title={title}
            subtitle={institution}
            period={period}
          >
            {description && (
              <Paragraph variant="small" className="mt-1">
                {description}
              </Paragraph>
            )}
            {meta && (
              <Paragraph variant="small" className="mt-1 font-mono">
                {meta}
              </Paragraph>
            )}
          </TimelineEntry>
        ))}
      </ol>
    </Card>
  );
}
