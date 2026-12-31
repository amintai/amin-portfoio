import { roles } from "../content/experience";
import { formatRange } from "../lib/dates";

/** Every role. `full` adds what was done in each one and the tools used. */
export function Experience({ full }: { full?: boolean }) {
  return (
    <ul className="entries">
      {roles.map(({ title, start, end, description, highlights, tools }) => (
        <li className="row" key={title}>
          <div>
            <h3>{title}</h3>
            <p className="meta">Tntra · {formatRange(start, end)}</p>
          </div>
          <div>
            <p>{description}</p>
            {full && (
              <>
                <ul className="points">
                  {highlights.map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
                <p className="meta">Worked with: {tools.join(", ")}</p>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
