import React, { useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StickyNote } from "lucide-react";

export default function Notes({ data }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-sm">
          <StickyNote className="ml-2 h-4 w-4" />
          الملاحظات
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <DialogHeader className="text-center mb-8 underline">
          <DialogTitle className="text-center text-xl">الملاحظات</DialogTitle>
        </DialogHeader>
        <div className="grid gap-3 border border-gray-300 p-5 rounded-2xl">
          {data.notes ? (
            <h2 className="text-lg   font-medium mb-2"> {data.notes} </h2>
          ) : (
            <h2 className="text-center py-8 text-muted-foreground">
              لا توجد ملاحظات لهذا العميل
            </h2>
          )}
        </div>
        <DialogFooter className="mt-6">
          <div className="flex justify-between gap-4 items-center w-full">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                إغلاق
              </Button>
            </DialogClose>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
