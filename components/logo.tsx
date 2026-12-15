export function Logo({
  className = "h-10 w-auto sm:h-12",
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className="inline-flex items-center overflow-hidden rounded-xl bg-white px-3 py-1.5 shadow-sm ring-1 ring-black/5 sm:rounded-2xl">
      <img src="/images/logo-header.png" alt="Kovart Digital School & Studios" className={className} />
    </span>
  );
}
