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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";

export default function UpdateDashboard() {
  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <button className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md">
            <Pencil className="ml-1 h-4 w-4" />
            تحديث طلب
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[625px]" dir="rtl">
          <DialogHeader className="text-center mb-8 underline "></DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1"> الاسم</Label>
              <Input id="name-1" name="الاسم" />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="phone-1"> رقم الهاتف</Label>
              <Input id="phone-1" name="رقم الهاتف" />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="email-1"> البريد الالكتروني</Label>
              <Input id="email-1" name="البريد الالكتروني" />
            </div>

            <div className="grid gap-3">
              <Select>
                <Label htmlFor="email-1"> الوزارة </Label>

                <SelectTrigger className="">
                  <SelectValue placeholder="الوزارة" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    <SelectLabel> الوزارات </SelectLabel>
                    <SelectItem value="apple">Apple</SelectItem>
                    <SelectItem value="banana">Banana</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-3">
            <Label htmlFor="entity-1"> الجهة</Label>
            <Input id="entity-1" name="الجهة" />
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
