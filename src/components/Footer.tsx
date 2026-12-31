import { profile } from "../content/profile";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
      <p className="muted">
        {profile.name}, {profile.location}
      </p>
      <ul className="links">
        <li>
          <a href={`mailto:${profile.email}`}>Email</a>
        </li>
        {profile.links.map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
      </div>
    </footer>
  );
}
