"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
  duration?: number;
  once?: boolean;
  variant?: "up" | "fade" | "scale" | "left" | "right";
};

export function Reveal({
  className,
  style,
  delay = 0,
  duration = 720,
  once = true,
  variant = "up",
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) {
            observer.unobserve(entry.target);
          }
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const revealStyle = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-duration": `${duration}ms`,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      className={cx("reveal-base", `reveal-${variant}`, visible && "reveal-in", className)}
      style={revealStyle}
      {...props}
    />
  );
}
