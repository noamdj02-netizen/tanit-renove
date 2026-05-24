import { motion, useMotionValue, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "default" | "outline" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export function MagneticButton({
  href,
  onClick,
  type = "button",
  variant = "default",
  children,
  className,
  disabled,
}: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });

  const motionHandlers = {
    style: { x: springX, y: springY },
    onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      x.set((e.clientX - rect.left - rect.width / 2) * 0.1);
      y.set((e.clientY - rect.top - rect.height / 2) * 0.1);
    },
    onMouseLeave: () => {
      x.set(0);
      y.set(0);
    },
  };

  const buttonClass = cn(
    "h-11 rounded-full px-6 text-sm shadow-sm",
    className,
  );

  if (href) {
    return (
      <motion.div {...motionHandlers} className="inline-flex">
        <Button
          variant={variant}
          size="lg"
          className={buttonClass}
          render={<a href={href} onClick={onClick} />}
          disabled={disabled}
        >
          {children}
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div {...motionHandlers} className="inline-flex">
      <Button
        type={type}
        variant={variant}
        size="lg"
        className={buttonClass}
        onClick={onClick}
        disabled={disabled}
      >
        {children}
      </Button>
    </motion.div>
  );
}
