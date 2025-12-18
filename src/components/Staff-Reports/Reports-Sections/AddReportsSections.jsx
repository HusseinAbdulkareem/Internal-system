import { useState } from "react";
import toast from "react-hot-toast";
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
import { useAxios } from "@/hooks/useAxios";

export default function AddReportsSections({ refetch }) {
  const axios = useAxios();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const initialFormState = {
    name: "",
    description: "",
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("departments", formData);

      if (response.status >= 400) {
        const errorMsg =
          response.data?.error?.message || "حدث خطأ أثناء الإرسال";
        toast(errorMsg);
        return;
      }

      toast("تم اضافة قسم جديد");
      refetch();
      setOpen(false);
    } catch (error) {
      const errorMsg =
        error.response?.data?.error?.message || "حدث خطأ أثناء الإرسال";
      toast(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDialogChange = (isOpen) => {
    setOpen(isOpen);
    if (!isOpen) {
      setFormData(initialFormState);
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <Button>إضافة قسم جديد</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center mb-8 underline">
            <DialogTitle className="text-center text-xl">
              إضافة قسم جديد
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name">
                اسم القسم <span className="text-red-500">*</span>
              </Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
              />
            </div>

            <div className="grid gap-3">
              <Label htmlFor="description">
                الوصف <span className="text-red-500">*</span>
              </Label>
              <Input
                id="description"
                type="text"
                name="description"
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
              />
            </div>
          </div>

          <DialogFooter className="mt-6">
            <div className="flex justify-between gap-4 items-center">
              <Button type="submit" disabled={loading}>
                {loading ? "جاري الحفظ..." : "حفظ"}
              </Button>

              <DialogClose asChild>
                <Button type="button" variant="outline">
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
