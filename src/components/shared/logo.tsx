import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg" | "xl";

const sizeMap: Record<LogoSize, { icon: number; text: string }> = {
  sm: { icon: 22, text: "text-lg" },
  md: { icon: 28, text: "text-xl" },
  lg: { icon: 36, text: "text-2xl" },
  xl: { icon: 48, text: "text-4xl" },
};

export function Click4Logo({
  size = "md",
  href,
  className,
  iconOnly = false,
}: {
  size?: LogoSize;
  href?: string;
  className?: string;
  iconOnly?: boolean;
}) {
  const { icon, text } = sizeMap[size];

  const content = (
    <span className={cn("flex items-center gap-2 select-none", className)}>
      <Click4Icon size={icon} />
      {!iconOnly && (
        <span
          className={cn("font-black tracking-tight leading-none", text)}
          style={{ fontFamily: "var(--font-sans), sans-serif" }}
        >
          click4
          <span className="text-primary">.run</span>
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex">
        {content}
      </Link>
    );
  }

  return content;
}

export function Click4Icon({ size = 28, className }: { size?: number; className?: string }) {
  const s = size;
  return (
    <svg
      width={s}
      height={s}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Lime outer square (slightly offset to bottom-right) */}
      <rect
        x="6"
        y="6"
        width="34"
        height="34"
        rx="5"
        fill="oklch(0.849 0.207 128.8)"
      />
      {/* Black inner square */}
      <rect
        x="2"
        y="2"
        width="34"
        height="34"
        rx="5"
        fill="oklch(0.09 0.012 128.8)"
      />
      {/* Speed lines */}
      <path
        d="M7 20 L13 20"
        stroke="oklch(0.849 0.207 128.8)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M7 24.5 L11 24.5"
        stroke="oklch(0.849 0.207 128.8)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Lightning bolt */}
      <path
        d="M22 8 L16 22 L20.5 22 L15 36 L29 20 L23.5 20 L29 8 Z"
        fill="oklch(0.849 0.207 128.8)"
      />
    </svg>
  );
}
