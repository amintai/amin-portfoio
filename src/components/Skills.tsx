import { skills } from "../content/experience";

export function Skills() {
  return (
    <dl className="skills">
      {skills.map(({ area, items }) => (
        <div className="row" key={area}>
          <dt>{area}</dt>
          <dd>{items}</dd>
        </div>
      ))}
    </dl>
  );
}
