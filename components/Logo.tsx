import Image from "next/image";
import Link from "next/link";

export function Logo({ white = false, className = "" }: { white?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Talentegra home" className={`inline-flex shrink-0 items-center ${className}`}>
      <Image src={white ? "/brand/talentegra-white.svg" : "/brand/talentegra.svg"} alt="Talentegra" width={176} height={20} priority className="h-[19px] w-auto" />
    </Link>
  );
}
