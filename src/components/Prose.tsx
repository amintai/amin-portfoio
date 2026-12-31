import { useEffect, useRef } from "react";

/**
 * Renders HTML built from this repository's own Markdown. Never pass it text from visitors.
 *
 * A `.steps` block pairs a drawing with the text about it. The drawing stays in view, and the
 * shapes whose `data-on` names the step being read are lit. Without JavaScript nothing is lit.
 */
export function Prose({ html }: { html: string }) {
  const prose = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = [...(prose.current?.querySelectorAll<HTMLElement>(".steps") ?? [])];
    if (blocks.length === 0) return;
    const update = () => {
      for (const block of blocks) {
        const steps = [...block.querySelectorAll<HTMLElement>("[data-step]")];
        const reading = steps.filter((step) => step.getBoundingClientRect().top < window.innerHeight * 0.35).at(-1) ?? steps[0];
        for (const step of steps) step.classList.toggle("reading-now", step === reading);
        for (const shape of block.querySelectorAll<SVGElement>("[data-on]")) {
          shape.classList.toggle("lit", shape.dataset.on!.split(" ").includes(reading.dataset.step!));
        }
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [html]);

  return <div className="prose" ref={prose} dangerouslySetInnerHTML={{ __html: html }} />;
}
