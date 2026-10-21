export function Logo({
  className = "h-11 w-auto sm:h-14",
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className="inline-flex items-center bg-white px-2 py-1">
      <img src="/images/logo-header.png" alt="Kovart Digital School" className={className} />
    </span>
  );
}
