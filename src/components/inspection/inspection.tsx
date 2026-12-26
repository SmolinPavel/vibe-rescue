"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import face from "@/assets/pavel-smolin-face.jpg";
import { findings, type FindingId } from "@/content/inspection";
import { site } from "@/content/site";
import { CheckIcon } from "../icons";
import { markerId } from "./marker";
import { TidepoolScreen } from "./tidepool-screen";

const buttonBase =
  "inline-flex min-h-12 grow cursor-pointer items-center justify-center rounded-lg px-4 font-semibold transition-colors";
const solidButton = "bg-butter text-ink hover:bg-butter-light";
const outlineButton = "border-2 border-foam/50 hover:border-white";
const quietButton = "underline decoration-2 hover:decoration-4";

/** A made-up app the visitor can inspect and repair, one finding at a time. */
export function Inspection() {
  const [selectedId, setSelectedId] = useState<FindingId>(findings[0].id);
  const [fixedIds, setFixedIds] = useState<ReadonlySet<FindingId>>(new Set());

  const fixButtonRef = useRef<HTMLButtonElement>(null);

  const selectedIndex = findings.findIndex(({ id }) => id === selectedId);
  const isFixed = fixedIds.has(selectedId);
  const allFixed = fixedIds.size === findings.length;
  const nextFinding = findings.find(
    ({ id }) => id !== selectedId && !fixedIds.has(id),
  );

  /** On small screens the app scrolls behind the note, so keep the part it is about in view. */
  function reveal(id: FindingId) {
    const isSideBySide = window.matchMedia("(min-width: 64rem)").matches;
    document
      .getElementById(markerId(id))
      ?.scrollIntoView({ block: isSideBySide ? "nearest" : "start" });
  }

  function select(id: FindingId) {
    setSelectedId(id);
    reveal(id);
  }

  function selectNext(id: FindingId) {
    select(id);
    // This button can disappear on the last problem, so hand focus on.
    fixButtonRef.current?.focus({ preventScroll: true });
  }

  function toggleFixed() {
    const next = new Set(fixedIds);
    if (isFixed) {
      next.delete(selectedId);
    } else {
      next.add(selectedId);
    }
    setFixedIds(next);
    reveal(selectedId);
  }

  return (
    <figure className="mt-10 lg:mt-14">
      {/* On small screens the note sticks to the bottom while the app scrolls behind it. The
          paired margins stop it from covering the top of the app. */}
      <div className="flex flex-col lg:grid lg:grid-cols-[22rem_1fr] lg:items-start lg:gap-6">
        <div className="-mb-76 lg:mb-0">
          <TidepoolScreen
            selectedId={selectedId}
            fixedIds={fixedIds}
            onSelect={select}
          />
        </div>

        <div className="sticky bottom-3 z-20 mt-80 rounded-xl bg-ink p-4 text-white shadow-[0_12px_32px_rgb(15_48_58/0.35)] [--focus-ring:var(--color-butter)] sm:p-6 lg:bottom-auto lg:top-24 lg:order-first lg:mt-0 lg:p-7 lg:shadow-none">
          <div className="flex items-center gap-2.5 lg:gap-3">
            <Image
              src={face}
              alt=""
              sizes="2.75rem"
              className="size-7 rounded-full object-cover lg:size-11"
            />
            <p className="flex grow justify-between leading-snug lg:block">
              <span className="font-semibold">What Pavel sees</span>
              <span className="block text-[0.9375rem] text-foam">
                Note {selectedIndex + 1} of {findings.length}
              </span>
            </p>
          </div>

          {/* All notes share one cell, so the panel never changes height. */}
          <div aria-live="polite" className="mt-3 grid lg:mt-5">
            {findings.map((item) => {
              const isCurrent = item.id === selectedId;
              return (
                <div
                  key={item.id}
                  className={`col-start-1 row-start-1 ${isCurrent ? "" : "invisible"}`}
                >
                  <FindingNote finding={item} isFixed={fixedIds.has(item.id)} />
                </div>
              );
            })}
          </div>

          {allFixed && (
            <p className="mt-3 font-semibold lg:mt-6">
              All three fixed. Now it’s ready to ship.
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-3 lg:mt-6">
            <button
              ref={fixButtonRef}
              type="button"
              onClick={toggleFixed}
              className={`${buttonBase} ${isFixed ? quietButton : solidButton}`}
            >
              {isFixed ? "Undo the fix" : "Fix it"}
            </button>
            {nextFinding && (
              <button
                type="button"
                onClick={() => selectNext(nextFinding.id)}
                className={`${buttonBase} ${isFixed ? solidButton : outlineButton}`}
              >
                Next problem
              </button>
            )}
            {allFixed && (
              <a href="#contact" className={`${buttonBase} ${solidButton}`}>
                {site.callToAction}
              </a>
            )}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-[0.9375rem] text-muted lg:pl-[23.5rem]">
        Tidepool is a made-up app with realistic problems. Pick a marker, then
        fix what’s behind it.
      </figcaption>
    </figure>
  );
}

type FindingNoteProps = {
  finding: (typeof findings)[number];
  isFixed: boolean;
};

function FindingNote({ finding, isFixed }: FindingNoteProps) {
  return (
    <div className="grid">
      <div
        className={`col-start-1 row-start-1 transition-opacity duration-300 ${isFixed ? "invisible opacity-0" : ""}`}
      >
        <p className="display text-[1.375rem] leading-tight lg:text-[1.625rem]">
          {finding.title}
        </p>
        <p className="mt-2 leading-normal lg:mt-3">{finding.impact}</p>
        <details className="lg:hidden">
          <summary className="flex min-h-11 w-fit cursor-pointer items-center font-semibold underline decoration-2">
            Why?
          </summary>
          <p className="leading-normal text-foam">{finding.cause}</p>
        </details>
        <p className="mt-3 hidden text-foam lg:block">
          <span className="font-semibold text-white">Why: </span>
          {finding.cause}
        </p>
      </div>
      <div
        className={`col-start-1 row-start-1 transition-opacity duration-300 ${isFixed ? "" : "invisible opacity-0"}`}
      >
        <p className="display text-[1.375rem] leading-tight lg:text-[1.625rem]">
          {finding.fixedTitle}
        </p>
        <p className="mt-3 flex gap-2.5">
          <CheckIcon className="mt-1 size-5 shrink-0 text-butter" />
          {finding.fix}
        </p>
      </div>
    </div>
  );
}
