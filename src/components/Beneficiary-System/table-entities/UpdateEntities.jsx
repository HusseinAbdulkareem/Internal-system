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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Min } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useAxios } from "@/hooks/useAxios";
import { Loader2, Pencil } from "lucide-react";
import toast from "react-hot-toast";

export default function UpdateEntities({ data, refetch }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: data.name,
    ministryId: data.ministryId ? data.ministryId.toString() : "",
    phone: data.phone || "",
    email: data.email || "",
    address: data.address || "",
  });

  const configQuery = Min(1, 1000); // Fetch all ministries for dropdown
  const { data: ministriesData } = useQuery(configQuery);
  const ministries = ministriesData?.data || [];
  const axios = useAxios();

  const validateForm = () => {
    if (formData.name === "") {
      toast("اسم الجهة مطلوب");
      return false;
    }
    if (formData.name.length < 3) {
      toast("اسم الجهة يجب أن يكون أكثر من 3 حروف");
      return false;
    }
    if (formData.ministryId === "") {
      toast("يرجى اختيار الوزارة");
      return false;
    }
    return true;
  };

  const HandlerUpdate = async () => {
    if (!validateForm()) {
      return;
    }
    setIsLoading(true);
    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        ministryId: Number(formData.ministryId),
      };
      const response = await axios.put(
        `/contacts/entities/${data._id || data.id}`,
        payload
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

      toast("تم تعديل التشكيل");

      refetch();
      setOpen(false);
    } catch {
      toast("حدث خطأ أثناء تعديل التشكيل");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md">
          <Pencil className="ml-1 h-4 w-4" />
          تعديل الجهة
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <DialogHeader className="text-center mb-8 underline">
          <DialogTitle className="text-center text-xl">
            تعديل بيانات الجهة
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="name-1">اسم الجهة</Label>
            <Input
              placeholder={formData.name ? formData.name : " لا يوجد اسم جهة"}
              id="name-1"
              name="اسم الجهة"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              disabled={isLoading}
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="ministry" className="text-right">
              الوزارة
            </Label>
            <Select
              placeholder={formData.ministryId ? "" : "لا توجد وزارة"}
              value={formData.ministryId.toString()}
              onValueChange={(value) => {
                setFormData({ ...formData, ministryId: value });
              }}
              disabled={isLoading}
            >
              <SelectTrigger className="w-full h-11">
                <SelectValue placeholder="اختر الوزارة" />
              </SelectTrigger>
              <SelectContent>
                {ministries?.map((ministry) => (
                  <SelectItem
                    key={ministry._id || ministry.id}
                    value={(ministry._id || ministry.id).toString()}
                  >
                    {ministry.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-3">
            <Label htmlFor="phone"> رقم الهاتف </Label>
            <Input
              placeholder={
                formData.phone ? formData.phone : " لا يوجد رقم هاتف"
              }
              id="phone"
              name="رقم الهاتف"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              disabled={isLoading}
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="email"> البريد الإلكتروني </Label>
            <Input
              placeholder={
                formData.email ? formData.email : " لا يوجد بريد إلكتروني"
              }
              id="email"
              name="البريد الإلكتروني"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              disabled={isLoading}
            />
          </div>

          <div className="col-span-2 grid gap-3">
            <Label htmlFor="address"> العنوان </Label>
            <Input
              placeholder={
                formData.address ? formData.address : " لا يوجد عنوان"
              }
              id="address"
              name="العنوان"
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
            <Button type="button" onClick={HandlerUpdate} disabled={isLoading}>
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
      </DialogContent>
    </Dialog>
  );
}
