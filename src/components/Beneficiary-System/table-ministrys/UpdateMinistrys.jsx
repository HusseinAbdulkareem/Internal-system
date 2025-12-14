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
import { Pencil, Loader2 } from "lucide-react";
import { useAxios } from "@/hooks/useAxios";
import { useState } from "react";
import toast from "react-hot-toast";

export default function UpdateMinistrys({ data, refetch }) {
  const axios = useAxios();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: data.name || "",
    email: data.email || "",
    phone: data.phone || "",
    address: data.address || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    try {
      const response = await axios.put(
        `contacts/ministries/${data.id}`,
        formData
      );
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

      toast("تم تعديل  الوزارة");

      refetch();
      setOpen(false);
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
          تعديل الوزارة
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center mb-8 underline ">
            <h1 className="text-center">تعديل بيانات الوزارة</h1>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">اسم الوزارة</Label>
              <Input
                placeholder={formData.name ? "" : "لا توجد وزارة"}
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                placeholder={formData.email ? "" : "لا يوجد بريد إلكتروني"}
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input
                placeholder={formData.phone ? "" : "لا يوجد رقم هاتف"}
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="address">العنوان</Label>
              <Input
                placeholder={formData.address ? "" : "لا يوجد عنوان"}
                id="address"
                name="address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <div className="flex justify-between gap-4 items-center w-full">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري الحفظ...
                  </>
                ) : (
                  "حفظ التغييرات"
                )}
              </Button>

              <DialogClose asChild>
                <Button type="button" variant="outline" disabled={isLoading}>
                  اغلاق
                </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
