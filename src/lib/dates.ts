const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const formatMonth = (value: string) => {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1]} ${year}`;
};

/** "2023-01-23" becomes "23 Jan 2023". Works on the text, so time zones can't shift the day. */
export const formatDate = (value: string) => `${Number(value.slice(8))} ${formatMonth(value)}`;

/** "2026-10" and null become "Oct 2026 – Present". */
export const formatRange = (start: string, end: string | null) =>
  `${formatMonth(start)} – ${end ? formatMonth(end) : "Present"}`;
