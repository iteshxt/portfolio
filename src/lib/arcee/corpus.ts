import { ARCEE_FACTS } from "@/content/arcee-facts";
import { CASE_STUDIES } from "@/content/case-studies";
import { DIALABS_SITE, DIALABS_URL, RELEASES, TEAM_NOTE } from "@/content/dialabs";
import { ACHIEVEMENTS, CERTIFICATES, EDUCATION, EXPERIENCE, PRINCIPLES, SKILLS } from "@/content/profile";
import { ARCHIVE_PROJECTS, STAR_PROJECTS, type Project } from "@/content/projects";
import { SITE } from "@/content/site";
import { RESUME_PATH } from "@/lib/resume";

/**
 * Arcee's knowledge: chunks built straight from the site's content files
 * (docs/spec.md §8.3), so what Arcee knows always matches what the site says.
 */
export type Chunk = { id: string; title: string; url: string; text: string };

function links(p: Project): string {
  const out = [p.links.live && `live: ${p.links.live}`, p.links.repo && `code: ${p.links.repo}`, ...(p.links.extra ?? []).map((l) => `${l.label}: ${l.href}`)];
  return out.filter(Boolean).join("; ");
}

export function buildCorpus(): Chunk[] {
  const chunks: Chunk[] = [];

  // The core: always sent to the model, whatever the question.
  chunks.push({
    id: "about-itesh",
    title: "Who Itesh is",
    url: "/about",
    text: [
      `${SITE.name} (people also call him Itesh) is an ${SITE.role}. He fine-tunes models, builds agents and ships the product around them.`,
      `His three star projects, in order: ${STAR_PROJECTS.map((p) => `${p.name} (${p.day.replace(/\.$/, "")})`).join("; ")}. Arcee is the one he's proudest of: he built it solo.`,
      `He worked as ${EXPERIENCE.map((e) => `${e.role} at ${e.company} (${e.period})`).join(" and ")}.`,
      `He co-founded DiaLabs, an open-source AI/ML lab (${DIALABS_SITE}). He's a computer science student at Lovely Professional University.`,
      `Besides the stars he has shipped ${ARCHIVE_PROJECTS.length} more projects. Email: ${SITE.email}.`,
      // Always sent, so "cv?", "resume" or "can I get his CV" find the PDF however they're worded.
      `His resume (CV) is a one-page PDF: https://iteshxt.me${RESUME_PATH} (also the Resume sticker in every page's footer).`,
    ].join(" "),
  });

  chunks.push({
    id: "site-map",
    title: "The site's pages",
    url: "/",
    text: "Pages on iteshxt.me: Home (/) with the hero, his star projects as posters, more projects, DiaLabs, experience and contact; Work (/work) with every project, the three case files and a shipping manifest; case studies for Arcee (/work/arcee), PatentIQ (/work/patentiq) and DiaChat (/work/diachat); About (/about), a laptop lid of stickers plus how he works and where he's worked; DiaLabs (/dialabs), the lab notebook; Contact (/contact), a postcard you can send; and this chat (/arcee).",
  });

  chunks.push({
    id: "how-he-works",
    title: "How Itesh works (house rules)",
    url: "/about",
    text: PRINCIPLES.map((p) => `${p.line} ${p.proof}`).join(" "),
  });
  for (const e of EXPERIENCE) {
    chunks.push({
      id: `exp-${e.company.toLowerCase().replace(/\W+/g, "-")}`,
      title: `${e.company}: ${e.role}`,
      url: "/about",
      text: `${e.role} at ${e.company} (${e.period}). ${[...e.day, ...e.night].join(" ")}`,
    });
  }

  chunks.push({
    id: "education",
    title: "Education",
    url: "/about",
    text: `${EDUCATION.map((e) => `${e.detail} at ${e.school} (${e.period}), ${e.score}.`).join(" ")} He's still studying there, so his CGPA can still change. Only share grades if someone asks for them directly.`,
  });

  chunks.push({
    id: "skills",
    title: "Skills and tools",
    url: "/about",
    text: SKILLS.map((g) => `${g.group}: ${g.items.join(", ")}.`).join(" "),
  });

  chunks.push({
    id: "achievements",
    title: "Achievements and certificates",
    url: "/about",
    text: [...ACHIEVEMENTS.map((a) => `${a.title}: ${a.detail}`), ...CERTIFICATES.map((c) => `Certificate: ${c.name} (${c.issuer}, ${c.date}).`)].join(" "),
  });

  for (const p of STAR_PROJECTS) {
    const cs = CASE_STUDIES[p.slug as keyof typeof CASE_STUDIES];
    const url = `/work/${p.slug}`;
    chunks.push({
      id: `star-${p.slug}`,
      title: `${p.name} (star project ${p.order})`,
      url,
      text: `${p.name} is one of Itesh's three star projects. ${p.day} How it works: ${p.night} Stack: ${p.stack.join(", ")}. ${cs ? `Role: ${cs.role}. When: ${cs.timeline}. Status: ${cs.status}. ${cs.stats.map((s) => `${s.value} ${s.label}`).join("; ")}.` : ""} Links: ${links(p)}.`,
    });
    if (!cs) continue;
    chunks.push({
      id: `star-${p.slug}-what`,
      title: `${p.name}: what it does`,
      url,
      text: `${cs.summary.day} ${cs.day.intro} ${cs.day.points.map((pt) => `${pt.title}: ${pt.body}`).join(" ")}`,
    });
    chunks.push({
      id: `star-${p.slug}-how`,
      title: `${p.name}: how it works`,
      url,
      text: `${cs.summary.night} ${cs.night.intro} ${cs.night.pipeline.map((s) => `${s.step}: ${s.body}`).join(" ")}`,
    });
    chunks.push({
      id: `star-${p.slug}-decisions`,
      title: `${p.name}: key decisions`,
      url,
      text: cs.night.decisions.map((d) => `${d.title}: ${d.body}`).join(" "),
    });
    if (cs.tested) {
      chunks.push({ id: `star-${p.slug}-tested`, title: `${p.name}: what it's tested on`, url, text: `${cs.tested.caption} ${cs.tested.items.join(", ")}.` });
    }
    if (cs.guards) {
      chunks.push({
        id: `star-${p.slug}-guards`,
        title: `${p.name}: safety rules`,
        url,
        text: `${cs.guards.caption} ${cs.guards.rules.map((r) => `${r.title}: ${r.body}`).join(" ")}${cs.guards.refused ? ` Refused outright: ${cs.guards.refused.join(", ")}.` : ""}`,
      });
    }
    if (cs.breakdown) {
      chunks.push({
        id: `star-${p.slug}-rubric`,
        title: `${p.name}: ${cs.breakdown.title}`,
        url,
        text: `${cs.breakdown.caption} ${cs.breakdown.rows.map((r) => `${r.label}: ${r.value} points`).join("; ")}.`,
      });
    }
    if (cs.progress) {
      chunks.push({
        id: `star-${p.slug}-phases`,
        title: `${p.name}: ${cs.progress.title}`,
        url,
        text: `${cs.progress.caption} ${cs.progress.rows.map((r) => `${r.label} (${r.state === "done" ? "gate passed" : r.state === "doing" ? "in progress" : "next"}): ${r.note}`).join("; ")}.`,
      });
    }
  }

  for (const p of ARCHIVE_PROJECTS) {
    chunks.push({
      id: `project-${p.slug}`,
      title: p.name,
      url: "/work",
      text: `${p.name} (${p.category}, ${p.year}): ${p.day} How it works: ${p.night} Stack: ${p.stack.join(", ")}. Links: ${links(p)}.`,
    });
  }

  for (const r of RELEASES) {
    chunks.push({
      id: `dialabs-${r.name.toLowerCase().replace(/\W+/g, "-")}`,
      title: `DiaLabs release: ${r.name}`,
      url: "/dialabs",
      text: `${r.name} (${r.kind}, a DiaLabs release). The question: ${r.question} What it is: ${r.day} Method: ${r.night} Result: ${r.result} Links: ${r.links.map((l) => `${l.label}: ${l.href}`).join("; ")}.`,
    });
  }

  chunks.push({
    id: "dialabs",
    title: "DiaLabs",
    url: "/dialabs",
    text: `Itesh co-founded DiaLabs (website ${DIALABS_SITE}, code ${DIALABS_URL}), an open-source AI/ML organisation that releases free AI products and developer tools. Releases he worked on: ${RELEASES.map((r) => `${r.name} (${r.kind}): ${r.day}`).join(" ")} ${TEAM_NOTE}`,
  });

  ARCEE_FACTS.forEach((f, i) => chunks.push({ id: `fact-${i}`, title: f.title, url: "/", text: f.text }));

  return chunks;
}

/** Every URL the content mentions: the only links Arcee may show. */
export function allowedUrls(): Set<string> {
  const urls = new Set<string>([
    "https://iteshxt.me",
    `https://iteshxt.me${RESUME_PATH}`,
    SITE.socials.github,
    SITE.socials.linkedin,
    SITE.socials.x,
    DIALABS_URL,
    DIALABS_SITE,
  ]);
  for (const p of [...STAR_PROJECTS, ...ARCHIVE_PROJECTS]) {
    if (p.links.live) urls.add(p.links.live);
    if (p.links.repo) urls.add(p.links.repo);
    p.links.extra?.forEach((l) => urls.add(l.href));
  }
  RELEASES.forEach((r) => r.links.forEach((l) => urls.add(l.href)));
  return urls;
}
