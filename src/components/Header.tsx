import { Link, NavLink } from "react-router";
import { nav } from "../content/nav";
import { profile } from "../content/profile";

export function Header() {
  return (
    <header className="header">
      <Link className="brand" to="/">
        {profile.name}
      </Link>
      <nav aria-label="Main">
        <ul className="links">
          {nav.map(({ label, to }) => (
            <li key={to}>
              <NavLink to={to} end={to === "/"}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
