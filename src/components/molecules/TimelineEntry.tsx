import type { PropsWithChildren } from "react";
import TimelineDot from "../atoms/TimelineDot";
import EntryHeader from "./EntryHeader";

interface TimelineEntryProps extends PropsWithChildren {
  title: string;
  subtitle: string;
  period: string;
}

export default function TimelineEntry({
  title,
  subtitle,
  period,
  children,
}: TimelineEntryProps) {
  return (
    <li className="relative ps-6 pb-5 before:absolute before:inset-s-1.25 before:top-4 before:-bottom-1 before:w-px before:bg-accent/50 before:content-[''] last:pb-0">
      <TimelineDot />
      <EntryHeader title={title} subtitle={subtitle} period={period} />
      {children}
    </li>
  );
}