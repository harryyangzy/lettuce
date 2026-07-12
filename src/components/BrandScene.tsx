import Image from "next/image";

/**
 * Decorative marks from Figma section 35:2 — exact exported vectors.
 * Used sparingly on the sign-in screen only.
 */
export function BrandScene() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <Image
        src="/brand/ellipse-1.svg"
        alt=""
        width={38}
        height={38}
        className="absolute left-[8%] top-[18%] opacity-90"
      />
      <Image
        src="/brand/ellipse-3.svg"
        alt=""
        width={47}
        height={47}
        className="absolute left-[14%] top-[12%] opacity-90"
      />
      <Image
        src="/brand/ellipse-1.svg"
        alt=""
        width={39}
        height={39}
        className="absolute right-[30%] top-[20%] opacity-80"
      />
      <Image
        src="/brand/layer-stack.svg"
        alt=""
        width={33}
        height={32}
        className="absolute right-[8%] top-[22%] opacity-90"
      />
      <Image
        src="/brand/layer-stack.svg"
        alt=""
        width={40}
        height={35}
        className="absolute right-[5%] top-[18%] scale-110 opacity-70"
      />
      <Image
        src="/brand/ellipse-1.svg"
        alt=""
        width={27}
        height={27}
        className="absolute bottom-[12%] left-[30%] opacity-80"
      />
      <Image
        src="/brand/ellipse-1.svg"
        alt=""
        width={20}
        height={20}
        className="absolute bottom-[38%] left-[72%] opacity-70"
      />
      <Image
        src="/brand/ellipse-1.svg"
        alt=""
        width={20}
        height={20}
        className="absolute bottom-[38%] left-[78%] opacity-70"
      />
      <Image
        src="/brand/ellipse-1.svg"
        alt=""
        width={20}
        height={20}
        className="absolute bottom-[38%] left-[84%] opacity-70"
      />
    </div>
  );
}
