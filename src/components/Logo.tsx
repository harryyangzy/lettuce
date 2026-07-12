import Image from "next/image";

export function LogoMark({ size = 27 }: { size?: number }) {
  return (
    <Image
      src="/brand/logo-mark.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden
      className="shrink-0"
    />
  );
}

export function Logo({ size = 27 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark size={size} />
      <span
        className="font-brand font-bold text-lettuce"
        style={{ fontSize: size * 0.89, lineHeight: 1 }}
      >
        lettuce
      </span>
    </span>
  );
}
