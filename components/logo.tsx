export function Logo({
  className = "h-9 w-auto sm:h-11",
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className="inline-flex items-center overflow-hidden rounded-xl bg-white px-2.5 py-1.5 shadow-md ring-1 ring-black/5">
      <img
        src="/images/logo-kds-v3.png"
        alt="KDS — Kovart Digital School"
        className={className}
      />
    </span>
  );
}
