import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";
import { useState } from "react";
import { useAxios } from "@/hooks/useAxios";
import toast from "react-hot-toast";

export default function UpdateReportsSections({ data, refetch }) {
  const axios = useAxios();
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: data?.name || "",
    description: data?.description || "",
  });

  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await axios.put(`departments/${data.id}`, formData);

      if (
        response.status === 400 ||
        response.status === 401 ||
        response.status === 409 ||
        response.status === 403 ||
        response.status === 404 ||
        response.status === 500
      ) {
        toast(response.data?.error?.message);
        return;
      }

      toast("تم تعديل القسم");
      setOpen(false);
      refetch();
    } catch {
      toast("حدث خطأ أثناء العملية");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md">
          <Pencil className="ml-1 h-4 w-4" />
          تعديل القسم
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <DialogHeader className="text-center mb-8 underline ">
          <DialogTitle className="text-center text-xl">
            تحديث معلومات القسم
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="section-name">اسم القسم</Label>
            <Input
              id="section-name"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              disabled={isLoading}
              placeholder="أدخل اسم القسم"
              required
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="section-description">وصف القسم</Label>
            <Input
              id="section-description"
              name="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              disabled={isLoading}
              placeholder="أدخل وصف القسم"
            />
          </div>
        </div>

        <DialogFooter className="mt-6">
          <div className="  flex justify-between  gap-4 items-center">
            <Button type="submit" onClick={handleUpdate} isLoading={isLoading}>
              حفظ التغييرات
            </Button>

            <DialogClose asChild>
              <Button variant="outline"> اغلاق </Button>
            </DialogClose>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
