const paths = {
  right: "M4 10h12M11 5l5 5-5 5",
  left: "M16 10H4M9 5l-5 5 5 5",
  out: "M6 14 14 6M7.5 6H14v6.5",
};

export function Arrow({ to = "right" }: { to?: keyof typeof paths }) {
  return (
    <svg className={`arrow arrow-${to}`} viewBox="0 0 20 20" aria-hidden="true">
      <path d={paths[to]} />
    </svg>
  );
}
