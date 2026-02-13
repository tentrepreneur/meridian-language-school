import Image from "next/image";
import { siteName } from "@/content/site";
import { cx } from "@/lib/cx";

type BrandMarkProps = {
  compact?: boolean;
  showText?: boolean;
  scale?: number;
  className?: string;
  iconClassName?: string;
};

export function BrandMark({
  compact = false,
  showText = false,
  scale = 1,
  className,
  iconClassName,
}: BrandMarkProps) {
  return (
    <div className={cx("flex items-center gap-3", className)}>
      <div className={cx("relative overflow-visible", compact ? "h-14 w-14" : "h-16 w-16", iconClassName)}>
        <Image
          src="/brand/meridian-english-school-logo.png"
          alt={`${siteName} logo`}
          fill
          sizes={compact ? "56px" : "64px"}
          className="object-contain"
          style={{ transform: `scale(${scale})` }}
        />
      </div>

      {showText ? (
        <div>
          <p className={cx("font-serif leading-none text-brand", compact ? "text-lg" : "text-xl")}>
            {siteName}
          </p>
        </div>
      ) : null}
    </div>
  );
}
