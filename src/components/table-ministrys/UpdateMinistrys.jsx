import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";

export default function UpdateMinistrys() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <button className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md">
            <Pencil className="ml-1 h-4 w-4" />
            تعديل الوزارة
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[625px]" dir="rtl">
          <DialogHeader className="text-center mb-8 underline ">
            <h1 className="text-center">تعديل بيانات الوزارة</h1>
          </DialogHeader>

          <div className="grid  gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1"> اسم الوزارة</Label>
              <Input id="name-1" name="اسم الوزارة" />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <div className="  flex justify-between  gap-4 items-center">
              <Button type="submit">حفظ التغييرات</Button>

              <DialogClose asChild>
                <Button variant="outline"> اغلاق </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
