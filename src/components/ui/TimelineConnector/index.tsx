import "./styles.css";

/** Decorative dashed line that steps from one timeline card down to the next. */
export default function TimelineConnector({
  flipped = false,
}: {
  /** Mirrors the line so it steps down to the left instead of the right */
  flipped?: boolean;
}) {
  return (
    <svg
      className={`timeline-connector ${flipped ? "flipped" : ""}`}
      viewBox="0 0 560 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* pathLength fits exactly 52 dashes and 51 gaps, so both ends finish on a full dash */}
      <path
        d="M4 4 A12 12 0 0 0 16 16 H544 A12 12 0 0 1 556 28"
        pathLength={566}
        stroke="currentColor"
        strokeLinecap="round"
        strokeDasharray="5 6"
      />
    </svg>
  );
}
