"use client";

import { useEffect, useRef } from "react";
import { markEgg } from "@/lib/eggs";
import { printResume, RESUME_PRINT_IMAGE } from "@/lib/resume";

/**
 * Print to resume (docs/prd.md §6.5). Ctrl/⌘+P prints Itesh's own PDF (lib/resume). Printing
 * from the browser's menu can't be redirected to a file, so the print stylesheet swaps the site
 * for a vector copy of the PDF's page instead. Hidden on screen; the copy (~50 KB compressed)
 * loads once the page is idle, or the moment printing starts.
 */
export function PrintResume() {
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const load = () => {
      if (img.current && !img.current.getAttribute("src")) img.current.src = RESUME_PRINT_IMAGE;
    };
    // Safari has no requestIdleCallback.
    const idle = typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(load, { timeout: 8000 }) : setTimeout(load, 4000);
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        markEgg("print");
        printResume();
      }
    };
    window.addEventListener("beforeprint", load);
    window.addEventListener("keydown", onKey);
    return () => {
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      window.removeEventListener("beforeprint", load);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div data-print-resume="" className="print-resume hidden">
      <picture className="contents">
        <img ref={img} alt="Itesh Singh Tomar's resume" width={595} height={842} decoding="async" />
      </picture>
    </div>
  );
}
