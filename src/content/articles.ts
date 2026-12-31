/** Articles published elsewhere. Use a null date when the publication date is not confirmed. */
export type Article = {
  title: string;
  href: string;
  source: "Medium" | "Tntra" | "LinkedIn";
  date: string | null;
};

export const articles: Article[] = [
  {
    title: "The Future of Buying Decisions: Why Reddit Knows More About Your Next Amazon Purchase Than Amazon…",
    href: "https://amintai.medium.com/the-future-of-buying-decisions-why-reddit-knows-more-about-your-next-amazon-purchase-than-amazon-d2ca0cd58d4a",
    source: "Medium",
    date: "2026-04-04",
  },
  {
    title: "I Spent 5 Years Writing React. Here Are the 7 Things I Wish I Knew at Year One.",
    href: "https://amintai.medium.com/i-spent-5-years-writing-react-here-are-the-7-things-i-wish-i-knew-at-year-one-bae0c3844ded",
    source: "Medium",
    date: "2026-03-19",
  },
  {
    title: "9 Proven Ways a Fake Reviews Checker Saves Shoppers from Amazon Scams",
    href: "https://amintai.medium.com/9-proven-ways-a-fake-reviews-checker-saves-shoppers-from-amazon-scams-04d33c7c55d2",
    source: "Medium",
    date: "2026-03-02",
  },
  {
    title: "I Analyzed 50 Amazon Products With AI — Here’s What I Learned About Fake Reviews",
    href: "https://amintai.medium.com/i-analyzed-50-amazon-products-with-ai-heres-what-i-learned-about-fake-reviews-ef1aea422898",
    source: "Medium",
    date: "2026-02-26",
  },
  {
    title: "Automating Angular App Deployment to Google App Engine — With Jira Magic & a Dash of Fun",
    href: "https://amintai.medium.com/automating-angular-app-deployment-to-google-app-engine-with-jira-magic-a-dash-of-fun-9ab2be929f72",
    source: "Medium",
    date: "2025-07-24",
  },
  {
    title: "Understanding Micro-Frontend Architecture using vite-module-federation: A Beginner’s Guide",
    href: "https://amintai.medium.com/understanding-micro-frontend-architecture-using-vite-module-federation-a-beginners-guide-bbdf62f7569d",
    source: "Medium",
    date: "2025-01-07",
  },
  {
    title: "Destructuring, Resting, and Spread Operators in Modern JavaScript",
    href: "https://www.tntra.io/blog/destructuring-resting-and-spread-operators-in-javascript/",
    source: "Tntra",
    date: "2023-01-23",
  },
  {
    title: "Call, Bind and Apply Methods in JavaScript",
    href: "https://www.linkedin.com/pulse/understanding-call-bind-apply-methods-javascript-amin-tai-kyk0f/",
    source: "LinkedIn",
    date: null,
  },
];
