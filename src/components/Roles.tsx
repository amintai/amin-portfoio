import { roles } from "../content/experience";
import { formatRange } from "../lib/dates";

export function Roles() {
  return (
    <ul className="entries">
      {roles.map(({ title, start, end, highlights }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p className="meta">{formatRange(start, end)}</p>
          <ul className="points">
            {highlights.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
