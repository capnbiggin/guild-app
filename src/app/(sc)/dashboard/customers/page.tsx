import { lusitana } from "@/components/fonts";
import { Separator } from "@/components/ui/separator";
import Search from "@/components/search";
import CustomerSearchTable from "@/components/dashboard/customerSearchTable";
import AddCustomer from "@/components/dashboard/addCustomer";


export default async function Page(props: {
  searchParams?: Promise<{
    searchText?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const searchText = searchParams?.searchText || "";
  const currentPage = Number(searchParams?.page) || 1;
  // const totalPages = await getCustomerSearch(searchText);
  return (
    <div className="w-full">
      <div className="flex w-full flex-col gap-4">
        <h1 className={`${lusitana.className} font-bold text-2xl`}>
          Customers
        </h1>
        <Separator />
        <div className="flex justify-end">
          <AddCustomer />
        </div>
        <div className="w-full bg-dashnavbg rounded-2xl p-4 flex flex-col ">
          <Search placeholder="Search customers..." />
          <CustomerSearchTable
            searchText={searchText}
            currentPage={currentPage}
          />
        </div>
      </div>
    </div>
  );
}
