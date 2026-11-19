import Heading from "@/components/atoms/Heading";
import Paragraph from "@/components/atoms/Paragraph";

interface EntryHeaderProps {
  title: string;
  subtitle: string;
  period: string;
  className?: string;
}

export default function EntryHeader({
  title,
  subtitle,
  period,
  className,
}: EntryHeaderProps) {
  return (
    <header className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <Heading as="h3" variant="entry" className="text-text">
          {title}
        </Heading>
        <Paragraph variant="small" className="font-mono">
          {period}
        </Paragraph>
      </div>
      <Paragraph variant="body" className="text-accent max-w-none font-medium">
        {subtitle}
      </Paragraph>
    </header>
  );
}