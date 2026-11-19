  import { useId } from "react";
  import { useTranslation } from "react-i18next";
  import { LuBriefcaseBusiness } from "react-icons/lu";
  import Card from "../atoms/Card";
  import Paragraph from "../atoms/Paragraph";
  import CardHeader from "../molecules/CardHeader";
  import TimelineEntry from "../molecules/TimelineEntry";

  export default function ExperienceCard() {
    const { t } = useTranslation();
    const titleId = useId();
    const items = t("resume.experience.items", { returnObjects: true });

    return (
      <Card aria-labelledby={titleId}>
        <CardHeader
          id={titleId}
          title={t("resume.experience.title")}
          icon={LuBriefcaseBusiness}
        />

        <ol role="list" className="px-5 mt-3.5">
          {items.map(({ role, company, period, points }) => (
            <TimelineEntry
              key={`${company}-${period}`}
              title={role}
              subtitle={company}
              period={period}
            >
              <ul role="list" className="mt-2 space-y-1.5">
                {points.map((point, i) => (
                  <li
                    key={`${i}-${point}`}
                    className="flex items-start gap-2 before:mt-2 before:block before:h-0.5 before:w-2 before:shrink-0 before:rounded-full before:bg-accent before:content-[''] rtl:before:mt-3"
                  >
                    <Paragraph variant="small">{point}</Paragraph>
                  </li>
                ))}
              </ul>
            </TimelineEntry>
          ))}
        </ol>
      </Card>
    );
  }
