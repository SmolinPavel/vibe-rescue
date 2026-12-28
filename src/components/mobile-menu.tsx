"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { CloseIcon, MenuIcon } from "./icons";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    }
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      onBlur={({ relatedTarget }) => {
        // Tabbing past the last link would leave the menu covering the page.
        if (relatedTarget && !rootRef.current?.contains(relatedTarget)) {
          setIsOpen(false);
        }
      }}
      className="-mr-2.5 md:hidden"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen(!isOpen)}
        className="flex size-11 cursor-pointer items-center justify-center rounded-lg"
      >
        {isOpen ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
      </button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full animate-appear border-b border-line bg-paper shadow-[0_24px_32px_-16px_rgb(16_50_56/0.18)]"
      >
        <ul className="shell pb-4 pt-1">
          {navigation.map(({ label, href }) => (
            <li key={href} className="border-b border-line last:border-0">
              <a
                href={href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-14 items-center text-lg font-medium"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
