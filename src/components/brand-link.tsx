"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function BrandLink({ priority }: { priority?: boolean }) {
  const home = usePathname() === "/";
  return (
    <Link
      href="/"
      className="brand"
      // Next stops its own scroll partway when the link leads to the page you're already on.
      onNavigate={(e) => {
        if (!home) return;
        e.preventDefault();
        if (location.hash) history.pushState(null, "", "/");
        window.scrollTo({ top: 0 });
      }}
    >
      <Image src="/art/mark.png" alt="" width={36} height={36} priority={priority} />
      DJ Braum
    </Link>
  );
}
