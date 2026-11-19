import type { IconType } from "react-icons";
import Badge from "../atoms/Badge";

interface CardHeaderProps {
  icon: IconType;
  title: string;
  id?: string;
}

export default function CardHeader({ icon: Icon, title, id }: CardHeaderProps) {
  return (
    <div className="flex items-center gap-2 text-accent px-5 pb-1">
      <Icon aria-hidden="true" className="size-4" />
      <Badge as="h2" id={id} variant="plain" className="text-accent">
        {title}
      </Badge>
    </div>
  );
}