import { Fragment } from "react";
import { answers } from "../content/answers";
import { profile } from "../content/profile";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta({
    title: "Work with me",
    description: `${profile.title} at ${profile.employer}, based in ${profile.location}. What I do, what I've built and how to contact me.`,
    path: "/work-with-me",
  });

export default function WorkWithMe() {
  return (
    <>
      <div className="page-head">
        <h1>Work with me</h1>
        <p>
          {profile.title} at {profile.employer}
        </p>
        <p className="meta">{profile.location}</p>
      </div>
      <div className="prose">
        {answers(profile).map(({ question, answer }) => (
          <Fragment key={question}>
            <h2>{question}</h2>
            <p>{answer}</p>
          </Fragment>
        ))}
      </div>
      <ul className="links">
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        {profile.links.map(({ label, href }) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
