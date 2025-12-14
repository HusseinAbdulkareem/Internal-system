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
import { useAxios } from "@/hooks/useAxios";
import { useState } from "react";
import toast from "react-hot-toast";
export default function AddReportsSections({ refetch }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoding] = useState(false);
  const axios = useAxios();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const handlelSubmit = async (e) => {
    setLoding(true);
    e.preventDefault();
    try {
      const response = await axios.post("departments", formData);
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

      toast("تم اضافة قسم جديد");
      refetch();
      setOpen(false);
      setFormData({ name: "", description: "" });
    } catch {
      toast("حدث خطأ أثناء الإرسال ");
      setLoding(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>إضافة قسم جديد</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form onSubmit={handlelSubmit}>
          <DialogHeader className="text-center mb-8 underline ">
            <DialogTitle className="text-center text-xl">
              إضافة قسم جديد
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1"> اسم القسم</Label>
              <Input
                id="name-1"
                name="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description-1"> الوصف </Label>
              <Input
                id="description-1"
                type="text"
                name="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <div className="  flex justify-between  gap-4 items-center">
              <Button type="submit" disabled={loading}>
                حفظ{" "}
              </Button>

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
