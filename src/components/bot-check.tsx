"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";

type Turnstile = {
  render: (container: HTMLElement, options: object) => string | undefined;
  getResponse: (widgetId: string) => string | undefined;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

export type BotCheckHandle = {
  /** Loads the check. Safe to call again. */
  start: () => void;
  /** Waits for a token. Empty if the check is off, blocked, or too slow. */
  getToken: () => Promise<string>;
  /** Tokens work once, so every attempt to send needs a new one. */
  reset: () => void;
};

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TOKEN_TIMEOUT = 10_000;

let script: Promise<void> | null = null;

function loadScript() {
  script ??= new Promise<void>((resolve, reject) => {
    const element = document.createElement("script");
    element.src = SCRIPT_URL;
    element.async = true;
    element.onload = () => resolve();
    element.onerror = () => {
      // Lets the next attempt try again.
      element.remove();
      script = null;
      reject(new Error("Could not load Turnstile"));
    };
    document.head.append(element);
  });
  return script;
}

/**
 * Cloudflare Turnstile. It loads when someone starts using the form, so other
 * visitors never contact it, and it stays out of sight unless it needs a click.
 */
export function BotCheck({ ref }: { ref: Ref<BotCheckHandle> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);

  useImperativeHandle(ref, () => {
    async function start() {
      if (!SITE_KEY || widgetId.current) return;
      await loadScript();
      // The form may have gone, or another call may have got here first.
      if (!containerRef.current || widgetId.current) return;
      widgetId.current = window.turnstile?.render(containerRef.current, {
        sitekey: SITE_KEY,
        theme: "light",
        language: "en",
        appearance: "interaction-only",
        "response-field": false,
      });
    }

    return {
      start: () => void start().catch(() => {}),
      async getToken() {
        if (!SITE_KEY) return "";
        let blocked = false;
        start().catch(() => {
          blocked = true;
        });
        const deadline = Date.now() + TOKEN_TIMEOUT;
        while (!blocked && Date.now() < deadline) {
          const token =
            widgetId.current &&
            window.turnstile?.getResponse(widgetId.current);
          if (token) return token;
          await new Promise((resolve) => setTimeout(resolve, 150));
        }
        return "";
      },
      reset() {
        if (widgetId.current) window.turnstile?.reset(widgetId.current);
      },
    };
  }, []);

  useEffect(
    () => () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = undefined;
    },
    [],
  );

  return <div ref={containerRef} className="empty:hidden" />;
}
