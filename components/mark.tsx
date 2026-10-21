export function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-cream" : "text-navy"}`}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <path fill="currentColor" d="M24 6 4 17.2 24 28.4 44 17.2 24 6Z" />
        <path
          fill="currentColor"
          d="M12 22.2v9.4C12 34.2 17.4 38 24 38s12-3.8 12-6.4v-9.4l-12 6.6-12-6.6Z"
        />
        <path stroke="#e4532b" strokeWidth="2.2" d="M40 17.5V30" />
      </svg>
      <span>
        <span className="block font-serif text-[1.65rem] leading-none tracking-[-0.04em]">
          KDS
        </span>
        <span className="mt-1 block h-[3px] w-14 bg-orange" />
        <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.2em]">
          Kovart Digital School
        </span>
      </span>
    </span>
  );
}
