import { skills } from "./experience";
import { labItems } from "./lab";
import type { profile } from "./profile";
import { shorterWork } from "./shorter-work";

const list = new Intl.ListFormat("en-GB");

/** The questions on /work-with-me. Each answer has to make sense when quoted on its own. */
export function answers(p: typeof profile): { question: string; answer: string }[] {
  const own = labItems.filter(({ status }) => status === "Active" || status === "Open source");
  const earlier = shorterWork.map(({ title }) => {
    // Titles are written as headings, so keep acronyms and finish the one that isn't a noun.
    const name = title === "Manufacturing ERP" ? "manufacturing ERP" : title.toLowerCase();
    return `a ${title === "Pharmaceutical e-commerce" ? `${name} storefront` : name}`;
  });
  const all = [
    {
      question: "What do you do?",
      answer: `I'm ${p.name}, ${p.title} at ${p.employer}. ${p.summary}`,
    },
    {
      question: "What have you built?",
      answer: `At ${p.employer} I've worked on a geospatial product for environmental assessments, a regulatory workflow product, ${list.format(earlier)}. On my own I build ${list.format(own.map(({ name }) => name))}.`,
    },
    {
      question: "Which technologies do you use?",
      answer: [`I'm ${p.name}, and this is what I work with.`, ...skills.map(({ area, items }) => `${area}: ${items}.`)].join(" "),
    },
    {
      question: p.workPreference ? "Where are you based, and do you work remotely?" : "Where are you based?",
      answer: [`I'm a ${p.title} based in ${p.location}.`, p.workPreference].filter(Boolean).join(" "),
    },
    p.workTypes.length > 0 && {
      question: "What kind of work are you open to?",
      answer: `As a ${p.title}, I'm open to ${list.format(p.workTypes)}.`,
    },
    {
      question: "How do I contact you?",
      answer: `Email ${p.name} at ${p.email}, or find me on ${list.format(p.links.map(({ label }) => label))}.`,
    },
  ];
  return all.filter((item) => item !== false);
}
