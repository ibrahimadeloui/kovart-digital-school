export function UncroppedStageImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
}) {
  return (
    <div className={`relative overflow-hidden bg-[#071126] ${className}`}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={loading}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
      />
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`relative z-10 h-full w-full object-contain ${imgClassName}`}
      />
    </div>
  );
}
