"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CreditCard } from "lucide-react";

export default function CreditForm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"outline"} className="rounded-lg">
          <CreditCard />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Edit Customer Credit</DialogTitle>
        <p>Dialog Box</p>
      </DialogContent>
    </Dialog>
  );
}
