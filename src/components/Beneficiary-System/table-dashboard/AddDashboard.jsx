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
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useAxios } from "@/hooks/useAxios";
import toast from "react-hot-toast";

export default function AddDashboard({ refetch, ministries, entities }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const initialFormState = {
    email: "",
    departmentName: "",
    ministryId: "",
    responsiblePerson: "",
    companyName: "",
    phone1: "",
    phone2: "",
    entityId: "",
    personalContact: "",
    notes: "",
  };

  const [form, setForm] = useState(initialFormState);
  const axios = useAxios();

  const handleInput = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleDialogChange = (isOpen) => {
    setOpen(isOpen);
    if (!isOpen) {
      setForm(initialFormState);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.responsiblePerson === "") {
      toast("اسم الشخص المسؤول مطلوب");
      return;
    }

    if (form.responsiblePerson.length < 4) {
      toast("يجب أن يكون اسم الشخص المسؤول 4 أحرف على الأقل");
      return;
    }
    if (form.phone1.length !== 11) {
      toast("رقم الهاتف مطلوب ويجب أن يكون 11 رقمًا");
      return;
    }

    if (form.ministryId === "") {
      toast("اسم الوزارة  مطلوب");
      return;
    }

    if (form.entityId === "") {
      toast("  التشكيل مطلوب");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post("contacts/beneficiary-contacts", form);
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

      toast("تم اضافة جهة جديد");
      setOpen(false);
      setForm(initialFormState);
      setIsLoading(false);
      refetch();
    } catch {
      toast("حدث خطأ أثناء اضافة جهة");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="shadow-md">
          إضافة طلب جديد
        </Button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <form onSubmit={handleSubmit}>
          <DialogHeader className="mb-6 pb-4 border-b">
            <DialogTitle className="text-center text-2xl font-bold">
              إضافة جهة مستفيدة
            </DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 px-1">
            {/* responsiblePerson */}
            <InputField
              label="الشخص المسؤول"
              value={form.responsiblePerson}
              onChange={(v) => handleInput("responsiblePerson", v)}
              disabled={isLoading}
            />

            {/* phone1 */}
            <InputField
              label="رقم الهاتف 1"
              value={form.phone1}
              onChange={(v) => handleInput("phone1", v)}
              disabled={isLoading}
            />

            {/* phone2 */}
            <InputField
              label="رقم الهاتف 2"
              value={form.phone2}
              onChange={(v) => handleInput("phone2", v)}
              disabled={isLoading}
            />

            {/* email */}
            <InputField
              label="البريد الإلكتروني"
              value={form.email}
              onChange={(v) => handleInput("email", v)}
              disabled={isLoading}
            />

            {/*  الوزارات  */}
            <SelectField
              label="الوزارة"
              value={form.ministryId}
              onChange={(v) => handleInput("ministryId", Number(v))}
              options={ministries?.map((m) => ({
                id: m.id,
                label: m.name,
              }))}
              disabled={isLoading}
            />

            {/* التشكيل */}
            <SelectField
              label="التشكيل"
              value={form.entityId}
              onChange={(v) => handleInput("entityId", Number(v))}
              options={entities?.map((e) => ({
                id: e.id,
                label: e.name,
              }))}
              disabled={isLoading}
            />

            {/* القسم */}
            <InputField
              label="اسم القسم"
              value={form.departmentName}
              onChange={(v) => handleInput("departmentName", v)}
              disabled={isLoading}
            />

            {/* اسم الشركه  */}
            <InputField
              label="اسم الشركة"
              value={form.companyName}
              onChange={(v) => handleInput("companyName", v)}
              disabled={isLoading}
            />

            {/* جهة الاتصال */}
            <InputField
              label="جهة الاتصال"
              value={form.personalContact}
              onChange={(v) => handleInput("personalContact", v)}
              disabled={isLoading}
            />

            {/* ملاحظات */}
            <InputField
              label="ملاحظات"
              value={form.notes}
              onChange={(v) => handleInput("notes", v)}
              disabled={isLoading}
            />
          </div>

          <DialogFooter className="mt-8 gap-3 pt-4 border-t">
            <div className="flex justify-between gap-4 items-center w-full">
              <Button
                type="submit"
                disabled={isLoading}
                size="lg"
                className="min-w-[120px]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري الإضافة...
                  </>
                ) : (
                  "إضافة"
                )}
              </Button>

              <DialogClose asChild>
                <Button type="button" variant="outline" size="lg">
                  إلغاء
                </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

const InputField = ({ label, value, onChange, disabled }) => (
  <div className="space-y-2">
    <Label className="text-base font-medium">{label}</Label>
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="h-11"
    />
  </div>
);

const SelectField = ({ label, value, onChange, options, disabled }) => (
  <div className="space-y-2">
    <Label className="text-base font-medium">{label}</Label>
    <Select
      disabled={disabled || !options || options.length === 0}
      value={value ? String(value) : ""}
      onValueChange={(v) => onChange(v)}
    >
      <SelectTrigger className="h-11">
        <SelectValue
          placeholder={!options || options.length === 0 ? "لا توجد خيارات" : "اختر"}
          // إذا كان هناك قيمة مختارة، اعرض اسمها
          {...(value
            ? {
                children:
                  options?.find((item) => String(item.id) === String(value))
                    ?.label || "اختر",
              }
            : {})}
        />
      </SelectTrigger>
      <SelectContent>
        {!options || options.length === 0 ? (
          <SelectItem value="no-options" disabled>
            لا توجد خيارات
          </SelectItem>
        ) : (
          options.map((item) => (
            <SelectItem key={item.id} value={String(item.id)}>
              {item.label}
            </SelectItem>
          ))
        )}
      </SelectContent>
    </Select>
  </div>
);
