import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <main className="">
        <Image
          className="dark:invert"
          src="/guildlogo.svg"
          alt="Guild Logo"
          width={375}
          height={75}
          priority
        />
      </main>
    </div>
  );
}
