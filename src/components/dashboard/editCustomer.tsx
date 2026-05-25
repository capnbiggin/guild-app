"use client";

import CustomerForm from "@/components/dashboard/createEditCustomerForm";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";

export default function EditCustomer() {
  return (
    <Dialog>
                <DialogTrigger asChild>
                  <Button variant={"outline"} className="rounded-lg">
                    <Pencil className="size-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Customer</DialogTitle>
                    <CustomerForm />
                  </DialogHeader>
                </DialogContent>
              </Dialog>
  )
}