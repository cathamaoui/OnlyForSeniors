import Image from "next/image";

export function BrandLogo() {
  return (
    <span className="brand-wordmark">
      <Image src="/brand-mark.png" width={42} height={42} alt="" className="brand-mark" />
      <span>Only For Seniors</span>
    </span>
  );
}
