import { findings, type FindingId } from "@/content/inspection";
import { Pin } from "./pin";

type MarkerProps = {
  id: FindingId;
  isSelected: boolean;
  isFixed: boolean;
  onSelect: (id: FindingId) => void;
  className?: string;
};

export const markerId = (id: FindingId) => `marker-${id}`;

/** A pin on the part of the app it concerns. Selecting it opens the matching note. */
export function Marker({
  id,
  isSelected,
  isFixed,
  onSelect,
  className = "",
}: MarkerProps) {
  const index = findings.findIndex((finding) => finding.id === id);
  const finding = findings[index];

  return (
    <button
      id={markerId(id)}
      type="button"
      aria-pressed={isSelected}
      aria-label={`Note ${index + 1}: ${isFixed ? finding.fixedTitle : finding.title}`}
      onClick={() => onSelect(id)}
      className={`absolute z-10 cursor-pointer rounded-full rounded-bl-[18%] bg-white p-[3px] shadow-[0_4px_12px_rgb(16_50_56/0.28)] transition-[scale] duration-300 ease-settle hover:scale-110 ${isSelected ? "scale-110" : ""} ${className}`}
    >
      <Pin number={index + 1} isFixed={isFixed} className="size-9.5" />
    </button>
  );
}
