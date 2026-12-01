/**
 * Extra facts for Arcee, the site's chatbot (docs/spec.md §8.3), beyond what
 * the project and profile content already says. Only things Itesh has stated
 * or that the repos show. Anything not here or in the content is "not shared".
 */
export const ARCEE_FACTS: { title: string; text: string }[] = [
  {
    title: "Contacting Itesh",
    text: "The best way to reach Itesh is email at mail.iteshxt@gmail.com. He's also on LinkedIn (linkedin.com/in/iteshxt), GitHub (github.com/iteshxt) and X (@iteshxt). Visitors can write him a postcard on the Contact page, or leave a message through Arcee: Arcee drafts it, the visitor checks it and presses Send, and it lands in his inbox. For availability, roles or rates, ask him directly.",
  },
  {
    title: "Itesh's resume (CV)",
    text: "Itesh's resume, also called his CV (curriculum vitae), is a one-page PDF and is public. Download it at https://iteshxt.me/itesh-resume.pdf, from the Resume sticker in the footer of every page, or from the Resume stamp on the Contact page. Pressing Ctrl + P (or Cmd + P on a Mac) on any page prints it.",
  },
  {
    title: "About this website",
    text: "iteshxt.me is built with Next.js, React, TypeScript and Tailwind CSS, hosted on Vercel, and designed by Itesh. Its look is die-cut stickers on a cutting mat. Peeling the top-right corner like a sticker switches between light and dark. Every page has its own idea: Work is a shipping manifest, each case study is an opened case file, About is a laptop lid covered in stickers, DiaLabs is a lab notebook whose pages turn as you scroll, and Contact is a postcard you can actually send.",
  },
  {
    title: "Easter eggs on the site",
    text: "There are a few easter eggs: a hidden terminal (press the backtick or tilde key, or type terminal into Where to?) with some commands it doesn't list, a scuba-diving cat behind the Konami code, a tab title that begs you to come back, a 3am mode, printing any page gives a one-page resume, a 404 page where the model hallucinated, and the barcode on the Work page's shipping manifest is real: scan it with a phone (Google Lens or a barcode app; the address printed under it is a link too), sign the arrival card, and you get a numbered stamp in the visitors' passport (/visitors) while your name prints on the screen you scanned from. People who can't find them can look for a whisper in the footer. Arcee hints rather than spelling every one out.",
  },
  {
    title: "Small tools with personality",
    text: "Itesh also builds small tools for himself: a Chrome extension that logs into the LPU campus Wi-Fi automatically, a GNOME Files right-click entry for opening folders in Antigravity, and a scuba-diving cat boot animation for Linux.",
  },
  {
    title: "Aliases",
    text: "Itesh sometimes publishes as 'petrioteer', for example the dia-convo-v1.2c model on Hugging Face.",
  },
  {
    title: "Private things he hasn't shared",
    text: "Itesh keeps his personal life off the site: his hobbies and what he does for fun in his free time, relationships, family, age, where he lives and salary haven't been shared, so Arcee doesn't guess at them. Grades only if asked.",
  },
];
