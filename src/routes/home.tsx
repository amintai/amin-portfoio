import { profile } from "../content/profile";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta({ title: "Home", description: `${profile.title} at ${profile.employer}. ${profile.summary}`, path: "/" });

export default function Home() {
  return (
    <div className="hero">
      <p className="muted">
        {profile.title} at {profile.employer}
      </p>
      <h1>{profile.headline}</h1>
      <p className="lead">{profile.summary}</p>
    </div>
  );
}
