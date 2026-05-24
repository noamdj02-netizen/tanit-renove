import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "header" | "hero" | "footer";
  tone?: "default" | "on-dark";
  className?: string;
  showTagline?: boolean;
};

function LogoMark({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden
    >
      <rect
        x="4"
        y="4"
        width="40"
        height="40"
        rx="12"
        className={onDark ? "fill-background/15" : "fill-primary/12"}
      />
      <path
        d="M14 16h20v4H26v16h-4V20H14v-4z"
        className={onDark ? "fill-background" : "fill-primary"}
      />
      <path
        d="M12 32h24"
        className={onDark ? "stroke-background" : "stroke-primary"}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M16 12h16"
        className={
          onDark ? "stroke-background/60" : "stroke-accent-foreground/70"
        }
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const sizes = {
  header: { mark: "size-9", title: "text-base", tagline: "text-[9px] tracking-[0.32em]" },
  hero: { mark: "size-16 md:size-[4.5rem]", title: "text-2xl md:text-3xl", tagline: "text-[11px] md:text-xs tracking-[0.38em]" },
  footer: { mark: "size-8", title: "text-base", tagline: "text-[9px] tracking-[0.28em]" },
};

export function Logo({
  variant = "header",
  tone = "default",
  className,
  showTagline = true,
}: LogoProps) {
  const s = sizes[variant];
  const onDark = tone === "on-dark";
  const heroStacked =
    variant === "hero" && !className?.includes("flex-row");

  return (
    <div
      className={cn(
        "inline-flex items-center gap-3",
        heroStacked && "flex-col gap-4 text-center",
        className,
      )}
    >
      <LogoMark className={s.mark} onDark={onDark} />
      <div
        className={cn(
          "flex flex-col leading-none",
          heroStacked && "items-center",
        )}
      >
        <span
          className={cn(
            "font-display font-bold tracking-tight",
            onDark ? "text-background" : "text-foreground",
            s.title,
          )}
        >
          Tanit
          <span className="text-primary">
            {" "}
            Rénové
          </span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-1.5 font-medium uppercase",
              onDark ? "text-background/65" : "text-muted-foreground",
              s.tagline,
            )}
          >
            Rénovation &amp; nettoyage
          </span>
        )}
      </div>
    </div>
  );
}
