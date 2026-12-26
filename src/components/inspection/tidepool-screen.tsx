import type { FindingId } from "@/content/inspection";
import { LockIcon } from "../icons";
import { Marker } from "./marker";
import { PoolArt } from "./pool-art";

type TidepoolScreenProps = {
  selectedId: FindingId;
  fixedIds: ReadonlySet<FindingId>;
  onSelect: (id: FindingId) => void;
  /** Scrolls a marker clear of the notes. */
  onReveal: (id: FindingId) => void;
};

/** The example product. It is drawn as a real screen, but only the markers work. */
export function TidepoolScreen({
  selectedId,
  fixedIds,
  onSelect,
  onReveal,
}: TidepoolScreenProps) {
  const spotFixed = fixedIds.has("spot");
  const paymentFixed = fixedIds.has("payment");
  const privacyFixed = fixedIds.has("privacy");

  const markerProps = (id: FindingId) => ({
    id,
    isSelected: selectedId === id,
    isFixed: fixedIds.has(id),
    onSelect,
    onReveal,
  });

  /** Outlines the part of the screen that the open note is about. */
  const outline = (id: FindingId) => {
    if (selectedId !== id) return "outline-transparent";
    return fixedIds.has(id) ? "outline-fixed" : "outline-problem";
  };

  return (
    <div className="@container flex h-full flex-col overflow-hidden rounded-xl bg-white ring-1 ring-ink/15 lg:rounded-lg lg:ring-0">
      <div className="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5 text-sm text-muted">
        <LockIcon className="size-4 shrink-0" />
        tidepoolswim.example
      </div>

      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3.5 text-small @md:px-6">
        <p className="text-lg font-bold tracking-tight text-tide">
          tidepool
        </p>
        <div className="flex items-center gap-5">
          <span className="hidden @md:inline">Classes</span>
          <span className="hidden font-semibold text-tide @md:inline">
            My bookings
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-tide-tint text-sm font-semibold text-tide">
            MR
          </span>
        </div>
      </div>

      <div className="grid grow gap-x-6 gap-y-6 p-4 @md:p-6 @lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col">
          <PoolArt className="aspect-[7/2] @md:aspect-[12/5] w-full grow rounded-lg @lg:aspect-[4/3]" />
          <p className="mt-4 text-xl font-semibold leading-snug">
            Saturday beginners
          </p>
          <p className="text-muted">10:00 to 10:45, shallow pool</p>
          <div
            className={`relative mt-4 rounded-lg bg-tide-tint px-4 py-3 pr-14 outline-2 outline-offset-3 transition-[outline-color] duration-300 ${outline("spot")}`}
          >
            <Swap
              showSecond={spotFixed}
              first={
                <>
                  <p className="font-semibold text-tide">1 spot left</p>
                  <p className="text-small">2 people just paid for it</p>
                </>
              }
              second={
                <>
                  <p className="font-semibold text-tide">
                    {paymentFixed ? "You’re booked" : "Your spot is held"}
                  </p>
                  <p className="text-small">
                    {paymentFixed
                      ? "See you Saturday at 10:00"
                      : "Nobody else can book it"}
                  </p>
                </>
              }
            />
            <Marker {...markerProps("spot")} className="-top-4 right-3" />
          </div>
        </div>

        <div className="flex flex-col">
          <div
            className={`relative rounded-lg border border-ink/15 p-4 pr-14 outline-2 outline-offset-3 transition-[outline-color] duration-300 ${outline("payment")}`}
          >
            <p className="font-semibold">Payment received</p>
            <p className="text-small text-muted">
              $24.00, card ending 4242
            </p>
            <Marker {...markerProps("payment")} className="-top-4 right-3" />
          </div>

          <div className="relative mt-7 pr-14">
            <p className="text-xl font-semibold leading-snug">Your bookings</p>
            <Marker {...markerProps("privacy")} className="-top-2 right-3" />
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
                className={`relative rounded-lg outline-2 -outline-offset-2 transition-[outline-color] duration-300 ${outline("privacy")}`}
              >
                <BookingRow
                  name="Oliver Tran"
                  detail="Sunday juniors, (415) 555-0134"
                  className="bg-tide-tint"
                />
              </div>
            </Collapse>
            <Collapse open={privacyFixed && !paymentFixed}>
              <p className="rounded-lg border border-dashed border-ink/30 p-4 text-small text-muted">
                No bookings yet
              </p>
            </Collapse>
          </div>

          <div className="mt-auto hidden border-t border-ink/15 pt-4 text-small @lg:block">
            <p className="font-semibold">Before your first class</p>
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
      <p className="font-semibold">{name}</p>
      <p className="text-small text-muted">{detail}</p>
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
