import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAxios } from "@/hooks/useAxios";
import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function AddMinistrys({ refetch }) {
  const initialFormState = {
    name: "",
    email: "",
    phone: "",
    address: "",
  };
  const [formData, setFormData] = useState(initialFormState);
  const [open, setOpen] = useState(false);
  const handleDialogChange = (isOpen) => {
    setOpen(isOpen);
    if (!isOpen) {
      setFormData(initialFormState);
    }
  };
  const [isLoading, setIsLoading] = useState(false);
  const axios = useAxios();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.name === "") {
      toast("يرجى ملئ حقل اسم الوزارة");
      return;
    }
    if (formData.name.length < 4) {
      toast("اسم الوزارة يجب ان يكون اكثر من 4 حروف");
      return;
    }

    if (formData.email === "") {
      toast("يرجى ملئ البريد الإلكتروني");
      return;
    }

    if (formData.phone.length !== 11) {
      toast("رقم الهاتف يجب ان يكون 11 رقمًا");
      return;
    }
    if (formData.address === "") {
      toast("يرجى ملئ العنوان");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("contacts/ministries", formData);
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
      });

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

      toast("تم اضافة وزارة");

      refetch();
      setOpen(false);
      setFormData(initialFormState);
    } catch {
      toast("حدث خطأ أثناء العملية");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <Button>إضافة وزارة جديدة</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center mb-8 underline ">
            <h1 className="text-center">إضافة وزارة جديدة</h1>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">اسم الوزارة</Label>
              <Input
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
                    جاري الإضافة...{" "}
                  </>
                ) : (
                  "اضافة  الوزارة"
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
