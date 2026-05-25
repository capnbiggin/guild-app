import { lusitana } from "@/components/fonts";

export default function Page() {
  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} font-bold text-2xl`}>Reports</h1>
      </div>
    </div>
  );
}
