import { Badge } from "@/components/ui/badge";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <Badge variant="secondary" className={className}>
      {children}
    </Badge>
  );
}
