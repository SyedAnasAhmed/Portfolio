import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  description,
  className,
}: {
  kicker: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 md:mb-16 max-w-2xl", className)}>
      <p className="kicker mb-3">{kicker}</p>
      <h2 className="heading">{title}</h2>
      {description ? (
        <p className="muted mt-4 text-base md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
