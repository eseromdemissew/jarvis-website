import { Link } from "@tanstack/react-router";

/** Brand lockup: the provided mark from /public/brand + the Jarvis wordmark. */
export function Logo({
  className = "",
  tone = "dark",
  showWordmark = true,
  size = 28,
}: {
  className?: string;
  tone?: "dark" | "light";
  showWordmark?: boolean;
  size?: number;
}) {
  return (
    <Link
      to="/"
      aria-label="Jarvis home"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <img
        src="/brand/jarvis-icon.svg"
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="rounded-[28%]"
      />
      {showWordmark && (
        <span
          className={`text-[1.0625rem] font-semibold tracking-tight ${
            tone === "light" ? "text-white" : "text-ink"
          }`}
        >
          Jarvis
        </span>
      )}
    </Link>
  );
}
