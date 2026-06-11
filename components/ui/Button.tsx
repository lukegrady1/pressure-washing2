import Link from "next/link";
import type { Route } from "next";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

export type ButtonVariant = "red" | "outline-ink" | "ghost" | "paper";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-display font-bold uppercase tracking-[0.03em] transition-colors duration-200 select-none";

const sizes: Record<ButtonSize, string> = {
  md: "text-base px-5 py-3 rounded-[6px]",
  lg: "text-lg px-7 py-4 rounded-[6px]",
};

const variants: Record<ButtonVariant, string> = {
  // red fill, paper text, hover red-700, active translate-y
  red: "bg-red text-paper hover:bg-red-700 active:translate-y-px",
  // transparent, 1.5px ink border, hover ink bg/paper text
  "outline-ink":
    "bg-transparent text-ink border-[1.5px] border-ink hover:bg-ink hover:text-paper active:translate-y-px",
  // paper fill with red text (used on red CtaBand)
  paper: "bg-paper text-red hover:bg-paper-200 active:translate-y-px",
  // ink-600 text + red arrow, icon shifts right on hover
  ghost:
    "px-0 py-1 text-ink-600 hover:text-ink group/btn rounded-none [--btn-ghost:1]",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  /** Ghost variant shows a trailing arrow by default. */
  withArrow?: boolean;
};

type AsLink = CommonProps & {
  href: Route | string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

type AsButton = CommonProps &
  Omit<ComponentProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

function classesFor(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return cn(base, variant !== "ghost" && sizes[size], variants[variant], className);
}

function Inner({
  children,
  variant,
  withArrow,
}: {
  children: ReactNode;
  variant: ButtonVariant;
  withArrow: boolean;
}) {
  const showArrow = withArrow || variant === "ghost";
  return (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          weight="bold"
          className="size-[1.1em] text-red transition-transform duration-200 group-hover/btn:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );
}

export function Button(props: AsLink | AsButton) {
  if (props.href !== undefined) {
    const {
      href,
      variant = "red",
      size = "md",
      className,
      children,
      withArrow = false,
      ...rest
    } = props as AsLink;
    return (
      <Link
        href={href as Route}
        className={classesFor(variant, size, className)}
        {...rest}
      >
        <Inner variant={variant} withArrow={withArrow}>
          {children}
        </Inner>
      </Link>
    );
  }

  const {
    variant = "red",
    size = "md",
    className,
    children,
    withArrow = false,
    href: _href,
    ...rest
  } = props as AsButton;
  return (
    <button className={classesFor(variant, size, className)} {...rest}>
      <Inner variant={variant} withArrow={withArrow}>
        {children}
      </Inner>
    </button>
  );
}
