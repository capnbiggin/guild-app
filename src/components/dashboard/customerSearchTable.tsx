import { getCustomerSearch } from "@/lib/queries/customers";
import CreditForm from "@/components/dashboard/editCreditForm";
import EditCustomer from "@/components/dashboard/editCustomer";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function CustomerSearchTable({
  searchText,
  currentPage,
}: {
  searchText: string;
  currentPage: number;
}) {
  const customers = await getCustomerSearch(searchText, currentPage);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Phone</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.id}>
            <TableCell>{customer.customerName}</TableCell>
            <TableCell>${customer.amount}</TableCell>
            <TableCell>{customer.email}</TableCell>
            <TableCell>{customer.phone}</TableCell>
            <TableCell>
              <EditCustomer />
              <CreditForm />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
