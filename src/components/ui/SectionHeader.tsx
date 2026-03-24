import ScrollReveal from "@/components/ui/ScrollReveal";

interface SectionHeaderProps {
  label?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  label, title, titleAccent, description, center = true, light = false,
}: SectionHeaderProps) {
  return (
    <ScrollReveal>
      <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""} mb-8 md:mb-12`}>
        {label && (
          <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}>
            <span className={`inline-block w-8 h-px ${light ? "bg-accent-light" : "bg-accent"}`} />
            <span className={`text-xs font-bold uppercase tracking-[0.2em] ${
              light ? "text-accent-light" : "text-accent"
            }`}>
              {label}
            </span>
          </div>
        )}
        <h2 className={`font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.15] tracking-tight ${
          light ? "text-white" : "text-fg"
        }`}>
          {title}
          {titleAccent && (
            <span className={light ? " text-accent-light" : " text-gradient"}> {titleAccent}</span>
          )}
        </h2>
        {description && (
          <p className={`mt-4 text-base md:text-lg leading-relaxed max-w-2xl ${center ? "mx-auto" : ""} ${
            light ? "text-white/60" : "text-fg-muted"
          }`}>
            {description}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}
