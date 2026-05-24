import { TRUST_BADGES } from "@/lib/constants";
import { Separator } from "@/components/ui/separator";

export function TrustBar() {
  return (
    <div className="inline-flex max-w-full flex-wrap items-center justify-start gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1.5 md:gap-0 md:px-3">
      {TRUST_BADGES.map((badge, i) => (
        <div key={badge} className="flex items-center gap-1.5">
          {i > 0 && (
            <Separator
              orientation="vertical"
              className="hidden h-3 md:block"
            />
          )}
          <span className="px-1.5 text-[10px] font-medium text-foreground/70 md:text-[11px]">
            {badge}
          </span>
        </div>
      ))}
    </div>
  );
}
