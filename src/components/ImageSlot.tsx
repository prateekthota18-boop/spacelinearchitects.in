import type { SlotImageData } from "@content/projects";
import { Picture } from "./Picture";

type AspectRatio = "4/3" | "4/5" | "16/10" | "3/2" | "1/1" | "16/9" | "fill";
type SlotTone = "beige" | "tan" | "charcoal";

const aspectClasses: Record<AspectRatio, string> = {
  "4/3": "aspect-[4/3]",
  "4/5": "aspect-[4/5]",
  "16/10": "aspect-[16/10]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "16/9": "aspect-[16/9]",
  fill: "w-full h-full",
};

const toneClasses: Record<SlotTone, string> = {
  beige: "bg-[var(--brand-beige)] border-[rgba(43,43,41,0.18)] text-[rgba(43,43,41,0.68)]",
  tan: "bg-[var(--brand-tan)] border-[rgba(43,43,41,0.22)] text-[var(--brand-charcoal)]",
  charcoal: "bg-[rgba(43,43,41,0.08)] border-[rgba(43,43,41,0.2)] text-[rgba(43,43,41,0.72)]",
};

interface ImageSlotProps {
  label: string;
  aspect?: AspectRatio;
  tone?: SlotTone;
  image?: SlotImageData;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  hoverScale?: boolean;
  showFrame?: boolean;
  caption?: string;
}

/**
 * Architectural placeholder for images not yet supplied.
 * Renders a flat beige or tan framed block at the exact final aspect ratio.
 * Pass `image` later to seamlessly swap in an optimised <Picture> with zero layout shift.
 */
export function ImageSlot({
  label,
  aspect = "4/3",
  tone = "beige",
  image,
  sizes,
  priority = false,
  className = "",
  imageClassName,
  hoverScale = false,
  showFrame = true,
  caption,
}: ImageSlotProps) {
  if (image) {
    return (
      <div
        className={`relative overflow-hidden ${aspectClasses[aspect]} ${
          showFrame ? "border border-[var(--rule-hairline)]" : ""
        } ${className}`}
      >
        <div
          className={`w-full h-full ${
            hoverScale
              ? "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              : ""
          }`}
        >
          <Picture
            image={image}
            sizes={sizes}
            priority={priority}
            className={imageClassName}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden flex items-center justify-center ${aspectClasses[aspect]} ${
        toneClasses[tone]
      } ${showFrame ? "border" : ""} ${className}`}
    >
      {/* Subtle architectural corner ticks — no gradients or fake photos */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-[rgba(43,43,41,0.32)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b border-r border-[rgba(43,43,41,0.32)]"
      />

      <div className="px-6 text-center select-none">
        <span className="block text-[11px] font-bold uppercase tracking-[0.2em]">
          {label}
        </span>
        {caption ? (
          <span className="mt-1.5 block text-xs font-normal opacity-80">
            {caption}
          </span>
        ) : null}
      </div>
    </div>
  );
}
