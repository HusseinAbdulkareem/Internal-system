import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function AddReportsSections() {
  const [open, setOpen] = useState(false);
  const [loading, setLoding] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>إضافة قسم جديد</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form>
          <DialogHeader className="text-center mb-8 underline ">
            <DialogTitle className="text-center text-xl">
              إضافة قسم جديد
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1"> اسم القسم</Label>
              <Input id="name-1" name="الاسم" />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="phone-1"> الوصف </Label>
              <Input type="text" />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <div className="  flex justify-between  gap-4 items-center">
              <Button type="submit">حفظ </Button>

              <DialogClose asChild>
                <Button variant="outline"> اغلاق </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
