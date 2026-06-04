import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  children: React.ReactNode;
  className?: string;
}

export function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-12 md:py-20 first:pt-0", className)}
      aria-labelledby={`${id}-heading`}
    >
      {children}
    </section>
  );
}
