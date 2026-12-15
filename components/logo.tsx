export function Logo({
  className = "h-9 w-auto sm:h-11",
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className="inline-flex items-center overflow-hidden rounded-2xl bg-white px-3 py-1.5 shadow-md ring-1 ring-black/5">
      <img
        src="/images/kds-logo-official.png"
        alt="KDS — Kovart Digital School"
        className={className}
      />
    </span>
  );
}
