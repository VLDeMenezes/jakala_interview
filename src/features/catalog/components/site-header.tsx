import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="flex h-16.5 items-center justify-center bg-neutral-100">
      <Link href="/" aria-label="Dulces Pétalos, inicio" className="leading-none">
        <Image
          src="/logo_dulces_petalos.svg"
          alt="Logo Dulces Pétalos"
          width={50}
          height={50}
          preload
        />
      </Link>
    </header>
  );
}
