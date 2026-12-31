import { skills } from "../content/experience";
import { TechNames } from "./TechNames";

export function Skills() {
  return (
    <dl className="skills">
      {skills.map(({ area, items }) => (
        <div className="row" key={area}>
          <dt>{area}</dt>
          <dd>
            <TechNames text={items} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
