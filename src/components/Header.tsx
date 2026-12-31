import { NavLink } from "react-router";
import { nav } from "../content/nav";
import { profile } from "../content/profile";
import { PageLink } from "./PageLink";

export function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <PageLink className="brand" to="/">
          {profile.name}
        </PageLink>
        <nav aria-label="Main">
          <ul>
            {nav.map(({ label, to }) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} viewTransition>
                  {({ isActive }) => (
                    <>
                      {label}
                      {isActive && <span className="nav-marker" />}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
