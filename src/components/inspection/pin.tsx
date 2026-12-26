import { CheckIcon } from "../icons";

type PinProps = { number: number; isFixed: boolean; className?: string };

/** A review marker: red and numbered while the problem is open, green once it's fixed. */
export function Pin({ number, isFixed, className = "" }: PinProps) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full rounded-bl-[18%] font-semibold tabular-nums text-white transition-colors duration-300 ${
        isFixed ? "bg-fixed" : "bg-problem"
      } ${className}`}
    >
      {isFixed ? <CheckIcon className="w-1/2 animate-resolve" /> : number}
    </span>
  );
}
