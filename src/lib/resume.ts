/**
 * The resume (docs/prd.md §6.5): one PDF, Itesh's own, served from public/. Ctrl/⌘+P, the
 * terminal's `print` and the print egg print this file; the footer, the contact stamps, the
 * navigator and `open resume` download it. Replacing the PDF updates all of them; refresh the
 * print-view copy too (public/resume-print.svg: `pdftocairo -svg <pdf> public/resume-print.svg`).
 */
export const RESUME_FILE = "Itesh_Singh_Tomar_Resume.pdf";
export const RESUME_PATH = `/${RESUME_FILE}`;
/** What the browser prints when printing comes from its own menu (a page can't swap in a PDF there). */
export const RESUME_PRINT_IMAGE = "/resume-print.svg";

/** Saves the PDF under its own name. */
export function downloadResume() {
  const a = document.createElement("a");
  a.href = RESUME_PATH;
  a.download = RESUME_FILE;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

let frame: HTMLIFrameElement | null = null;

/**
 * Opens the print dialog for the PDF itself, so it prints exactly as Itesh made it: the PDF
 * loads in a hidden frame and the frame prints. Safari (and anything that refuses) opens the
 * PDF in a new tab instead, where printing is one click.
 */
export function printResume() {
  const safari = /^((?!chrome|chromium|android|crios|fxios).)*safari/i.test(navigator.userAgent);
  const fallback = () => window.open(RESUME_PATH, "_blank", "noopener");
  if (safari) return fallback();
  const print = () => {
    try {
      frame?.contentWindow?.focus();
      frame?.contentWindow?.print();
      // Hand the keyboard back to the page, or its shortcuts (and the next Ctrl+P) would go to the hidden frame.
      window.focus();
    } catch {
      fallback();
    }
  };
  if (frame?.isConnected && frame.dataset.ready) return print();
  frame?.remove();
  frame = document.createElement("iframe");
  frame.title = "Resume (for printing)";
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  // Not display:none or visibility:hidden: Chrome's PDF viewer won't start in a frame it can't see.
  Object.assign(frame.style, { position: "fixed", right: "0", bottom: "0", width: "1px", height: "1px", border: "0", opacity: "0", pointerEvents: "none" });
  frame.addEventListener(
    "load",
    () => {
      if (frame) frame.dataset.ready = "1";
      // The PDF viewer needs a beat after load before it will print.
      window.setTimeout(print, 150);
    },
    { once: true },
  );
  frame.src = RESUME_PATH;
  document.body.appendChild(frame);
}
