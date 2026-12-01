/**
 * The resume (docs/prd.md §6.5): one PDF, Itesh's own, served from public/. Ctrl/⌘+P, the
 * terminal's `print` and the print egg open this file in a new tab; the footer, the contact
 * stamps, the navigator and `open resume` download it. Replacing the PDF updates all of them;
 * refresh the print-view copy too (public/resume-print.svg: `pdftocairo -svg <pdf>
 * public/resume-print.svg`) and the link boxes below (`pdftohtml -xml -stdout -i <pdf>`).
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

/**
 * Opens Itesh's PDF itself in a new tab: the exact file, links and all, to print or save from
 * the browser's viewer. (Printing it from a hidden frame instead re-printed it, and a re-printed
 * PDF loses its links.)
 */
export function openResume() {
  window.open(RESUME_PATH, "_blank", "noopener");
}

/**
 * The links in the PDF, as boxes on its page (percent of the A4 page, from `pdftohtml -xml` on
 * the 892 × 1262 px page), laid over the print-view copy so a page printed or saved from the
 * browser's menu keeps them too.
 */
export const RESUME_LINKS: { href: string; top: number; left: number; width: number; height: number }[] = [
  { href: "mailto:mail.iteshxt@gmail.com", top: 122, left: 166, width: 146, height: 16 },
  { href: "https://www.linkedin.com/in/iteshxt", top: 122, left: 347, width: 139, height: 16 },
  { href: "https://github.com/iteshxt", top: 122, left: 523, width: 115, height: 16 },
  { href: "https://www.iteshxt.me", top: 122, left: 675, width: 64, height: 16 },
  { href: "https://gocaudal.com/", top: 406, left: 262, width: 99, height: 17 },
  { href: "https://www.sutr.store/", top: 519, left: 205, width: 88, height: 17 },
  { href: "https://github.com/iteshxt/arcee-agent", top: 719, left: 57, width: 40, height: 17 },
  { href: "https://patentiq.dialabs.tech/", top: 875, left: 57, width: 58, height: 17 },
  { href: "https://spinneret-dev.vercel.app", top: 1010, left: 57, width: 65, height: 17 },
].map((l) => ({ href: l.href, top: (l.top / 1262) * 100, left: (l.left / 892) * 100, width: (l.width / 892) * 100, height: (l.height / 1262) * 100 }));
