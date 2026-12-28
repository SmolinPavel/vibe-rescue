"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import face from "@/assets/pavel-smolin-face.jpg";
import { findings, type Finding, type FindingId } from "@/content/inspection";
import { site } from "@/content/site";
import { markerId } from "./marker";
import { Pin } from "./pin";
import { TidepoolScreen } from "./tidepool-screen";

const buttonBase =
  "inline-flex min-h-12 grow cursor-pointer items-center justify-center rounded-lg px-4 font-medium transition-[background-color,border-color,scale] active:scale-[0.98]";
const solidButton = "bg-butter text-ink hover:bg-butter-light";
const outlineButton = "border border-foam/60 hover:border-white";
const quietButton =
  "underline decoration-foam/60 underline-offset-4 hover:decoration-white";

/** A made-up app the visitor can inspect and repair, one finding at a time. */
export function Inspection() {
  const [selectedId, setSelectedId] = useState<FindingId>(findings[0].id);
  const [fixedIds, setFixedIds] = useState<ReadonlySet<FindingId>>(new Set());

  const fixButtonRef = useRef<HTMLButtonElement>(null);

  const selected = findings.find(({ id }) => id === selectedId)!;
  const isFixed = fixedIds.has(selectedId);
  const allFixed = fixedIds.size === findings.length;
  // Look forward from the open problem first, then wrap around to the start.
  const selectedIndex = findings.findIndex(({ id }) => id === selectedId);
  const nextFinding = [
    ...findings.slice(selectedIndex + 1),
    ...findings.slice(0, selectedIndex),
  ].find(({ id }) => !fixedIds.has(id));

  const progress = `${fixedIds.size} of ${findings.length} fixed`;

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

  function toggleFixed(event: React.MouseEvent) {
    // The second click of a double-click would undo the fix straight away.
    if (event.detail > 1) return;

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
    // The minimum height fits the longest note, so the buttons stay put between steps.
    // On small screens the notes stick to the bottom while the app scrolls behind them. The
    // paired margins stop them from covering the top of the app.
    <div className="mt-7 flex max-w-[66rem] flex-col lg:mt-8 lg:min-h-[40.5rem] lg:grid lg:grid-cols-[20rem_1fr] lg:rounded-xl lg:bg-deep lg:p-5">
      <div className="-mb-80 lg:mb-0">
        <TidepoolScreen
          selectedId={selectedId}
          fixedIds={fixedIds}
          onSelect={select}
          onReveal={reveal}
        />
      </div>

      <div className="surface-deep sticky bottom-3 z-20 mt-84 flex flex-col rounded-xl p-4 shadow-[0_12px_32px_rgb(16_50_56/0.35)] sm:p-6 lg:static lg:order-first lg:mt-0 lg:py-3 lg:pl-3 lg:pr-8 lg:shadow-none">
        <div className="flex items-center gap-2.5 max-lg:[@media(max-height:45rem)]:hidden">
          <Image
            src={face}
            alt=""
            sizes="2.25rem"
            className="size-8 rounded-full lg:size-9"
          />
          <h3 className="grow font-medium">My notes</h3>
          <p className="text-small tabular-nums text-foam">{progress}</p>
        </div>
        <p role="status" className="sr-only">
          {isFixed && `${selected.fixedTitle}. ${selected.fix} ${progress}.`}
        </p>

        <ol className="mt-3 min-h-38 sm:min-h-30 lg:mt-5 lg:min-h-0 lg:border-b lg:border-white/15">
          {findings.map((finding, index) => (
            <NoteItem
              key={finding.id}
              finding={finding}
              number={index + 1}
              isOpen={finding.id === selectedId}
              isFixed={fixedIds.has(finding.id)}
              onOpen={() => select(finding.id)}
            />
          ))}
        </ol>

        <div className="mt-auto pt-3 lg:pt-6">
          {allFixed && (
            <p className="mb-3 animate-appear font-medium lg:mb-4">
              Same app. Three fewer surprises for its customers.
            </p>
          )}
          <div
            className={`flex flex-wrap gap-3 ${allFixed ? "" : "lg:flex-nowrap lg:*:basis-0 lg:*:px-2"}`}
          >
            <button
              ref={fixButtonRef}
              type="button"
              onClick={toggleFixed}
              className={`${buttonBase} ${isFixed ? quietButton : solidButton} ${allFixed ? "order-last" : ""}`}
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
    </div>
  );
}

type NoteItemProps = {
  finding: Finding;
  number: number;
  isOpen: boolean;
  isFixed: boolean;
  onOpen: () => void;
};

/** All notes are listed on large screens. Small screens show only the open one. */
function NoteItem({ finding, number, isOpen, isFixed, onOpen }: NoteItemProps) {
  return (
    <li
      className={`lg:border-t lg:border-white/15 ${isOpen ? "" : "max-lg:hidden"}`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onOpen}
        className={`flex w-full items-start gap-2.5 text-left leading-snug transition-colors lg:py-4 ${
          isOpen
            ? "text-lg font-semibold tracking-tight max-lg:pointer-events-none"
            : "cursor-pointer text-foam hover:text-white"
        }`}
      >
        <span className="flex w-8 shrink-0 justify-center lg:w-9">
          <Pin number={number} isFixed={isFixed} className="size-6 text-small" />
        </span>
        <span className="text-balance">
          {isFixed ? finding.fixedTitle : finding.title}
        </span>
      </button>

      {isOpen && (
        <div
          key={isFixed ? "fixed" : "open"}
          className="animate-appear pl-10.5 lg:pl-11.5 leading-normal max-lg:mt-1.5 lg:pb-5"
        >
          {isFixed ? (
            <p>{finding.fix}</p>
          ) : (
            <>
              <p>{finding.impact}</p>
              <details className="lg:hidden">
                <summary className="flex min-h-11 w-fit cursor-pointer items-center font-medium underline decoration-foam/60 underline-offset-4">
                  Why it happens
                </summary>
                <p className="text-foam">{finding.cause}</p>
              </details>
              <p className="mt-3 hidden font-medium lg:block">Why it happens</p>
              <p className="hidden text-foam lg:block">{finding.cause}</p>
            </>
          )}
        </div>
      )}
    </li>
  );
}
