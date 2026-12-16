export function UncroppedStageImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "lazy",
  dark = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  dark?: boolean;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center overflow-hidden ${
        dark ? "bg-[#060f22]" : "bg-cream/60"
      } ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`block h-auto max-h-[400px] w-full object-contain ${imgClassName}`}
      />
    </div>
  );
}
