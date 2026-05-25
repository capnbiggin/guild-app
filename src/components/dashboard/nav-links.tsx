"use client";

import Link from "next/link";
import { HomeIcon, File, UsersRound } from "lucide-react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { name: "Dashboard", href: "/dashboard", icon: HomeIcon },
  { name: "Customers", href: "/dashboard/customers", icon: UsersRound },
  { name: "Reports", href: "/dashboard/reports", icon: File },
];

export default function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              "flex h-12 grow items-center justify-center gap-2 rounded-md bg-dashnavbg p-3 text-sm font-medium hover:bg-dashnavbg-highlight hover:text-dashnavbg-highlight-text md:flex-none md:justify-start md:p-2 md:px-3",
              {
                "bg-dashnavbg-highlight text-dashnavbg-highlight-text":
                  pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
