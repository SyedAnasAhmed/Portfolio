import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  title: string;
  href?: string;
  icon?: ReactNode;
  position?: "left" | "right";
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

const Button = ({
  title,
  href,
  icon,
  position = "right",
  variant = "primary",
  className,
  external,
}: ButtonProps) => {
  const content = (
    <>
      {position === "left" && icon}
      <span>{title}</span>
      {position === "right" && icon}
    </>
  );

  const shared =
    "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium transition-colors";

  const variants = {
    secondary:
      "border border-white/15 bg-white/[0.03] text-white hover:bg-white/[0.07] hover:border-white/25",
    ghost: "text-white-100 hover:text-white px-2",
  };

  const isHash = href?.startsWith("#");
  const isMail = href?.startsWith("mailto:");

  const wrap = (node: ReactNode, extraClass?: string) => {
    if (!href) return node;

    if (isMail || external) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cn("inline-flex", extraClass)}
        >
          {node}
        </a>
      );
    }

    return (
      <Link href={href} className={cn("inline-flex", extraClass)}>
        {node}
      </Link>
    );
  };

  if (variant === "primary") {
    const inner = (
      <span className="relative inline-flex h-12 overflow-hidden rounded-lg p-[1px]">
        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span
          className={cn(
            shared,
            "h-full w-full rounded-lg bg-slate-950 text-white backdrop-blur-3xl hover:bg-[#0d1024]",
            className
          )}
        >
          {content}
        </span>
      </span>
    );

    return href ? wrap(inner) : inner;
  }

  const classNames = cn(shared, variants[variant], className);

  if (!href) {
    return <span className={classNames}>{content}</span>;
  }

  if (isMail || external) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classNames}
      >
        {content}
      </a>
    );
  }

  if (isHash) {
    return (
      <a href={href} className={classNames}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classNames}>
      {content}
    </Link>
  );
};

export default Button;
