"use client";

import { useEffect, useState } from "react";
import { inspectedApp } from "@/content/inspection";

const AUTO_INSPECT_DELAY_MS = 2200;

const views = [
  { label: "What you see", inspecting: false },
  { label: "What I see", inspecting: true },
];

/** Shows a polished-looking app, then the problems hiding behind each part. */
export function AppInspector() {
  const [inspecting, setInspecting] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Reveal the problems once, unless the visitor gets there first.
  useEffect(() => {
    if (hasInteracted) return;
    const timer = setTimeout(() => setInspecting(true), AUTO_INSPECT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [hasInteracted]);

  return (
    <figure>
      <div
        role="group"
        aria-label="Choose how to look at the example app"
        className="mb-4 inline-flex rounded-full bg-hull p-1.5 text-base [--focus-ring:white] font-bold"
      >
        {views.map((view) => (
          <button
            key={view.label}
            type="button"
            aria-pressed={inspecting === view.inspecting}
            onClick={() => {
              setHasInteracted(true);
              setInspecting(view.inspecting);
            }}
            className="min-h-11 cursor-pointer rounded-full px-5 text-white transition-colors focus-visible:outline-offset-1 aria-pressed:bg-white aria-pressed:text-hull"
          >
            {view.label}
          </button>
        ))}
      </div>

      <div
        className={`overflow-hidden rounded-2xl transition-colors duration-500 ${
          inspecting ? "bg-hull text-white" : "bg-white text-hull"
        }`}
      >
        <p
          className={`border-b px-5 py-4 font-bold transition-colors duration-500 sm:px-7 ${
            inspecting ? "border-white/15" : "border-hull/10"
          }`}
        >
          {inspectedApp.name}
        </p>
        <ul>
          {inspectedApp.rows.map((row, index) => (
            <li
              key={row.label}
              className={`grid border-b px-5 py-4 transition-colors duration-500 last:border-b-0 sm:px-7 ${
                inspecting ? "border-white/15" : "border-hull/10"
              }`}
            >
              {/* Both layers share one grid cell, so switching never shifts the layout. */}
              <div
                aria-hidden={inspecting}
                className={`col-start-1 row-start-1 flex items-center justify-between gap-4 transition-opacity duration-300 ${
                  inspecting ? "opacity-0" : "opacity-100"
                }`}
              >
                <div>
                  <p className="font-bold leading-snug">{row.label}</p>
                  <p className="text-base leading-snug text-slate">
                    {row.detail}
                  </p>
                </div>
                <p className="shrink-0 rounded-full bg-fog px-3.5 py-1.5 text-sm font-bold">
                  {row.status}
                </p>
              </div>
              <div
                aria-hidden={!inspecting}
                style={{ transitionDelay: inspecting ? `${index * 140}ms` : "0ms" }}
                className={`col-start-1 row-start-1 transition-opacity duration-300 ${
                  inspecting ? "opacity-100" : "opacity-0"
                }`}
              >
                <p className="font-bold leading-snug text-buoy-light">
                  {row.finding}
                </p>
                <p className="text-base leading-snug text-mist">{row.cause}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-base font-medium">
        A made-up app with the kind of problems a demo won&apos;t show you.
      </figcaption>
    </figure>
  );
}
