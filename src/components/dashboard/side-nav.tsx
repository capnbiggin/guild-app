import Link from "next/link";
import Image from "next/image";
import { LogOut } from "lucide-react";
import NavLinks from "@/components/dashboard/nav-links";

export default function SideNav() {
  return (
    <div className="flex h-full flex-col px-3 py-4 md:px-2">
      <Link
        className="mb-2 flex h-20 items-end justify-start rounded-md bg-dashnavbg p-4 md:h-40"
        href="/"
      >
        <div>
          <Image
            src="/guildlogo.svg"
            alt="Guild Logo"
            width={150}
            height={30}
          />
        </div>
      </Link>
      <div className="flex grow flex-row justify-between space-x-2 md:flex-col md:space-x-0 md:space-y-2">
        <NavLinks />
        <div className="hidden h-auto w-full grow rounded-md bg-dashnavbg md:block"></div>
        <form>
          <button className="flex h-12 w-full grow items-center justify-center gap-2 rounded-md bg-dashnavbg p-3 text-sm font-medium hover:bg-dashnavbg-highlight hover:text-dashnavbg-highlight-text md:flex-none md:justify-start md:p-2 md:px-3">
            <LogOut className="w-6" />
            <div className="hidden md:block">Sign Out</div>
          </button>
        </form>
      </div>
    </div>
  );
}
