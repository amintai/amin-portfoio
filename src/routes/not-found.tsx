import { Link } from "react-router";

export const meta = () => [
  { title: "Page not found | Amin Tai" },
  { name: "robots", content: "noindex" },
];

export default function NotFound() {
  return (
    <div className="page-head">
      <h1>There's nothing at this address</h1>
      <p>The page may have moved, or the link may have a typo in it.</p>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </div>
  );
}
