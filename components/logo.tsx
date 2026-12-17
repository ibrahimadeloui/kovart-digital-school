export function Logo({
  className = "h-10 w-auto sm:h-12",
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className="inline-flex items-center">
      <img
        src="/images/logo-kds-transparent.png"
        alt="KDS — Kovart Digital School"
        className={className}
      />
    </span>
  );
}
