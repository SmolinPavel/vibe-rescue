import { findings, type FindingId } from "@/content/inspection";
import { CheckIcon } from "../icons";

type MarkerProps = {
  id: FindingId;
  isSelected: boolean;
  isFixed: boolean;
  onSelect: (id: FindingId) => void;
  className?: string;
};

export const markerId = (id: FindingId) => `marker-${id}`;

/** A numbered review marker pinned to the part of the app it concerns. */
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
      style={{ animationDelay: `${300 + index * 140}ms` }}
      className={`absolute z-10 flex size-11 animate-pin cursor-pointer items-center justify-center rounded-full rounded-bl-md border-[3px] border-white text-base font-bold text-white shadow-[0_4px_12px_rgb(15_48_58/0.3)] transition-[background-color,scale] duration-300 hover:scale-110 ${
        isFixed ? "bg-fixed" : "bg-problem"
      } ${isSelected ? "scale-110" : ""} ${className}`}
    >
      {isFixed ? <CheckIcon className="size-5" /> : index + 1}
    </button>
  );
}
