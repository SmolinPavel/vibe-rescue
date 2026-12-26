import type { FindingId } from "@/content/inspection";
import { LockIcon } from "../icons";
import { Marker } from "./marker";
import { PoolArt } from "./pool-art";

type TidepoolScreenProps = {
  selectedId: FindingId;
  fixedIds: ReadonlySet<FindingId>;
  onSelect: (id: FindingId) => void;
};

/** The example product. It is drawn as a real screen, but only the markers work. */
export function TidepoolScreen({
  selectedId,
  fixedIds,
  onSelect,
}: TidepoolScreenProps) {
  const spotFixed = fixedIds.has("spot");
  const paymentFixed = fixedIds.has("payment");
  const privacyFixed = fixedIds.has("privacy");

  const markerProps = (id: FindingId) => ({
    id,
    isSelected: selectedId === id,
    isFixed: fixedIds.has(id),
    onSelect,
  });

  /** Outlines the part of the screen that the open note is about. */
  const outline = (id: FindingId) => {
    if (selectedId !== id) return "outline-transparent";
    return fixedIds.has(id) ? "outline-fixed" : "outline-problem";
  };

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-12px_rgb(15_48_58/0.35)] ring-1 ring-ink/10">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-sky px-4 py-2.5 text-sm text-muted">
        <LockIcon className="size-4 shrink-0" />
        tidepoolswim.example
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-4 py-3.5 text-[0.9375rem] sm:px-7">
        <p className="text-lg font-extrabold tracking-tight text-tide">
          tidepool
        </p>
        <div className="flex items-center gap-5">
          <span className="hidden sm:inline">Classes</span>
          <span className="hidden font-semibold text-tide sm:inline">
            My bookings
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-tide-tint text-sm font-bold text-tide">
            MR
          </span>
        </div>
      </div>

      <div className="grid gap-x-7 gap-y-6 p-4 sm:p-7 md:grid-cols-[1.1fr_1fr]">
        <div>
          <PoolArt className="aspect-[12/5] w-full rounded-lg md:aspect-[4/3]" />
          <p className="mt-4 text-xl font-bold leading-snug">
            Saturday beginners
          </p>
          <p className="text-muted">10:00 to 10:45, shallow pool</p>
          <div
            className={`relative mt-4 rounded-lg bg-tide-tint px-4 py-3 pr-14 outline-3 outline-offset-2 transition-[outline-color] duration-300 ${outline("spot")}`}
          >
            <Swap
              showSecond={spotFixed}
              first={
                <>
                  <p className="font-bold text-tide">1 spot left</p>
                  <p className="text-[0.9375rem]">2 people are paying now</p>
                </>
              }
              second={
                <>
                  <p className="font-bold text-tide">{paymentFixed ? "You’re booked" : "Your spot is held"}</p>
                  <p className="text-[0.9375rem]">{paymentFixed
                      ? "See you Saturday at 10:00"
                      : "Nobody else can book it"}</p>
                </>
              }
            />
            <Marker {...markerProps("spot")} className="-top-5 right-3" />
          </div>
        </div>

        <div className="flex flex-col">
          <div
            className={`relative rounded-lg border border-ink/15 p-4 pr-14 outline-3 outline-offset-2 transition-[outline-color] duration-300 ${outline("payment")}`}
          >
            <p className="font-bold">Payment received</p>
            <p className="text-[0.9375rem] text-muted">
              $24.00, card ending 4242
            </p>
            <Marker {...markerProps("payment")} className="-top-5 right-3" />
          </div>

          <div className="relative mt-7 pr-14">
            <p className="text-xl font-bold leading-snug">Your bookings</p>
            <Marker {...markerProps("privacy")} className="-top-1 right-3" />
          </div>
          <div className="mt-4 grid">
            <Collapse open={paymentFixed}>
              <BookingRow
                name="Maya Reyes"
                detail="Saturday beginners, 10:00"
                className="bg-fixed-tint"
              />
            </Collapse>
            <Collapse open={!privacyFixed}>
              <div
                className={`relative rounded-lg outline-3 -outline-offset-3 transition-[outline-color] duration-300 ${outline("privacy")}`}
              >
                <BookingRow
                  name="Oliver Tran"
                  detail="Sunday juniors, (415) 555-0134"
                  className="bg-sky/70"
                />
              </div>
            </Collapse>
            <Collapse open={privacyFixed && !paymentFixed}>
              <p className="rounded-lg border border-dashed border-ink/30 p-4 text-[0.9375rem] text-muted">
                No bookings yet
              </p>
            </Collapse>
          </div>

          <div className="mt-auto hidden border-t border-ink/15 pt-4 text-[0.9375rem] md:block">
            <p className="font-bold">Before your first class</p>
            <p className="text-muted">
              Bring goggles and a towel, and arrive ten minutes early.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type BookingRowProps = { name: string; detail: string; className?: string };

function BookingRow({ name, detail, className = "" }: BookingRowProps) {
  return (
    <div className={`rounded-lg p-4 ${className}`}>
      <p className="font-bold">{name}</p>
      <p className="text-[0.9375rem] text-muted">{detail}</p>
    </div>
  );
}

type CollapseProps = { open: boolean; children: React.ReactNode };

/** Opens and closes a row of unknown height. */
function Collapse({ open, children }: CollapseProps) {
  return (
    <div
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-500 ease-settle ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        <div className="pb-3">{children}</div>
      </div>
    </div>
  );
}

type SwapProps = {
  showSecond: boolean;
  first: React.ReactNode;
  second: React.ReactNode;
};

/** Crossfades two pieces of content in the same space. */
function Swap({ showSecond, first, second }: SwapProps) {
  const layer = "col-start-1 row-start-1 transition-opacity duration-300";
  return (
    <div className="grid">
      <div className={`${layer} ${showSecond ? "invisible opacity-0" : ""}`}>
        {first}
      </div>
      <div className={`${layer} ${showSecond ? "" : "invisible opacity-0"}`}>
        {second}
      </div>
    </div>
  );
}
