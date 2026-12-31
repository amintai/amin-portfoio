import { Arrow } from "../components/Arrow";
import { Disagreement } from "../components/Disagreement";
import { PageLink } from "../components/PageLink";
import { pageMeta } from "../lib/meta";

const title = "How ReviewAI decides";
const description =
  "Amazon reviews, Reddit and YouTube don't always agree. This is how ReviewAI turns them into one answer, and stays honest about how sure it is.";

export const meta = () => pageMeta({ title, description, path: "/lab/reviewai" });

/** Everything here comes from ReviewAI's own code. If its rules change, change this page and Disagreement.tsx. */
export default function ReviewAI() {
  return (
    <article>
      <div className="page-head">
        <PageLink className="back" to="/lab">
          <Arrow to="left" />
          Everything in the lab
        </PageLink>
        <h1>{title}</h1>
        <p>{description}</p>
        <p className="meta">Role: I design, build and run it on my own</p>
        <p className="meta">Status: Active</p>
      </div>

      <Disagreement />

      <div className="prose">
        <h2>From reviews to an answer</h2>
        <ol>
          <li>
            <strong>Is there enough to go on?</strong> With fewer than three usable reviews it stops
            and says so, instead of guessing.
          </li>
          <li>
            <strong>What do the reviews say?</strong> An AI model reads them and suggests buy,
            caution or skip, with a trust score and a confidence score.
          </li>
          <li>
            <strong>Do the reviews look real?</strong> Ordinary code checks for copied text, generic
            praise and too many unverified buyers.
          </li>
          <li>
            <strong>Does anyone outside Amazon agree?</strong> Reddit posts and YouTube videos are
            searched at the same time, then compared with the Amazon result.
          </li>
        </ol>

        <h2>What I don't leave to the model</h2>
        <p>
          A model can sound certain about very little. So it makes the judgement, and code limits how
          sure it's allowed to be:
        </p>
        <ul>
          <li>
            <strong>A few reviews can't earn high confidence.</strong> With fewer than five, the
            score can't go above 35 at this step, whatever the model says.
          </li>
          <li>
            <strong>Suspicious reviews hold trust down.</strong> When the checks look bad, the model
            can't give a high trust score.
          </li>
          <li>
            <strong>Code decides what counts as a disagreement.</strong> The model reads the mood on
            Reddit and YouTube, but a fixed rule compares it with the Amazon result.
          </li>
          <li>
            <strong>A badly formed answer is rejected.</strong> The model gets one chance to correct
            it. After that, you see an error instead of a broken report.
          </li>
        </ul>

        <h2>Where it can still be wrong</h2>
        <p>
          The buy, caution or skip itself is still the model's judgement. It's told not to turn a buy
          into a skip without strong evidence, but that is an instruction, not a guarantee. The
          limits above control how sure it sounds, not whether it's right.
        </p>

        <h2>Try it</h2>
        <p>
          You can check a product at <a href="https://reviewai.pro/">reviewai.pro</a>. This page
          describes the full report for people who sign in. The Reddit and YouTube comparison is part
          of the paid plans, and the free check without an account is simpler.
        </p>
      </div>
    </article>
  );
}
