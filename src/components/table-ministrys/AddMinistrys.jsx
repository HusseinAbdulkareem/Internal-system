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

export default function AddMinistrys() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button>إضافة وزارة جديدة</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[625px]" dir="rtl">
          <DialogHeader className="text-center mb-8 underline ">
            <h1 className="text-center">إضافة وزارة جديدة</h1>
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
