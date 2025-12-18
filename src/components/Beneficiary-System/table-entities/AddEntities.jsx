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
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAxios } from "@/hooks/useAxios";

export default function AddEntities({ refetch }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const initialFormState = {
    name: "",
    ministryId: "",
    phone: "",
    email: "",
    address: "",
  };
  const [formData, setFormData] = useState(initialFormState);

  const handleDialogChange = (isOpen) => {
    setOpen(isOpen);
    if (!isOpen) {
      setFormData(initialFormState);
    }
  };

  const configQuery = Min(1, 1000);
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

    if (formData.phone === "") {
      toast("رقم الهاتف مطلوب");
      return false;
    }

    if (formData.phone.length !== 11 || !/^[0-9]{11}$/.test(formData.phone)) {
      toast("رقم الهاتف يجب أن يكون 11 رقم");
      return false;
    }

    if (formData.email === "") {
      toast("البريد الإلكتروني مطلوب");
      return false;
    }

    if (formData.address === "") {
      toast("العنوان مطلوب");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("contacts/entities", formData);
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

      toast("تم اضافة تشكيل");
      refetch();
      setOpen(false);
      setFormData({
        name: "",
        ministryId: "",
        phone: "",
        email: "",
        address: "",
      });
    } catch {
      toast("حدث خطأ أثناء اضافة تشكيل");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <Button>إضافة تشكيل </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center mb-8 underline ">
            <DialogTitle className="text-center text-xl">
              إضافة تشكيل جديد
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">اسم الجهة</Label>
              <Input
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
                value={formData.ministryId.toString()}
                onValueChange={(value) => {
                  setFormData({ ...formData, ministryId: parseInt(value) });
                }}
                disabled={isLoading || !ministries || ministries.length === 0}
              >
                <SelectTrigger className="w-full h-11">
                  <SelectValue
                    placeholder={
                      !ministries || ministries.length === 0
                        ? "لا توجد وزارات"
                        : "اختر الوزارة"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {!ministries || ministries.length === 0 ? (
                    <SelectItem value="no-options" disabled>
                      لا توجد وزارات
                    </SelectItem>
                  ) : (
                    ministries?.map((ministry) => (
                      <SelectItem
                        key={ministry.id}
                        value={ministry.id.toString()}
                      >
                        {ministry.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="phone"> رقم الهاتف </Label>
              <Input
                id="phone"
                name="  رقم الهاتف "
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                disabled={isLoading}
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                name="  البريد الإلكتروني "
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="grid gap-3 mt-4">
            <Label htmlFor="name-1"> العنوان </Label>
            <Input
              name=" العنوان "
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              disabled={isLoading}
            />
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
                  "اضافة التشكيل"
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
