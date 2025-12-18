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
import { useAxios } from "@/hooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import { Entitie } from "@/api/route";
import { Loader2, Pencil } from "lucide-react";
import toast from "react-hot-toast";

export default function UpdateDashboard({ refetch, data }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const axios = useAxios();
  const configQuery = Entitie(1, 1000); // Fetch all entities for dropdown
  const { data: entitiesData } = useQuery(configQuery);
  const entities = entitiesData?.data || [];
  const [formData, setFormData] = useState({
    responsiblePerson: data.responsiblePerson || "",
    phone1: data.phone1 || "",
    phone2: data.phone2 || "",
    email: data.email || "",
    entityId: data.entity?._id || "",
    companyName: data.companyName || "",
    departmentName: data.departmentName || "",
    notes: data.notes || "",
  });

  const handleUpdate = async () => {
    setIsLoading(true);

    const payload = {
      ...formData,
      email: formData.email.replace(/^mailto:/, ""),
      entityId: formData.entityId ? Number(formData.entityId) : undefined,
    };

    try {
      const response = await axios.put(
        `contacts/beneficiary-contacts/${data?.id}`,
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

      setOpen(false);
      setIsLoading(false);
      refetch();
    } catch {
      toast("حدث خطأ أثناء تعديل الجهة");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center w-full px-3 py-2 gap-2 text-sm hover:bg-secondary/50 rounded-md transition-colors">
          <Pencil className="h-4 w-4" />
          تعديل البيانات
        </button>
      </DialogTrigger>

      <DialogContent
        className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader className="mb-6 pb-4 border-b">
          <DialogTitle className="text-center text-2xl font-bold">
            تعديل بيانات الطلب
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 px-1">
          {/* First Name */}
          <div className="space-y-2">
            <Label
              htmlFor="responsiblePerson"
              className="text-base font-medium"
            >
              اسم الشخص المسؤول
            </Label>
            <Input
              placeholder={
                formData.responsiblePerson
                  ? formData.responsiblePerson
                  : "لا يوجد اسم مسؤول"
              }
              id="responsiblePerson"
              value={formData.responsiblePerson}
              onChange={(e) =>
                handleInputChange("responsiblePerson", e.target.value)
              }
              disabled={isLoading}
              className="h-11"
            />
          </div>

          {/* Phone Number 1 */}
          <div className="space-y-2">
            <Label htmlFor="phone1" className="text-base font-medium">
              رقم الهاتف 1
            </Label>
            <Input
              placeholder={
                formData.phone1 ? formData.phone1 : "لا يوجد رقم أساسي"
              }
              id="phone1"
              type="tel"
              value={formData.phone1}
              onChange={(e) => handleInputChange("phone1", e.target.value)}
              disabled={isLoading}
              className="h-11"
            />
          </div>

          {/* Phone Number 2 */}
          <div className="space-y-2">
            <Label htmlFor="phone2" className="text-base font-medium">
              رقم الهاتف 2
            </Label>
            <Input
              placeholder={
                formData.phone2 ? formData.phone2 : "لا يوجد رقم ثانوي"
              }
              id="phone2"
              type="tel"
              value={formData.phone2}
              onChange={(e) => handleInputChange("phone2", e.target.value)}
              disabled={isLoading}
              className="h-11"
            />
          </div>

          {/* Email  */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-base font-medium">
              البريد الالكتروني
            </Label>
            <Input
              placeholder={
                formData.email ? formData.email : "لا يوجد بريد إلكتروني"
              }
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              disabled={isLoading}
              className="h-11"
            />
          </div>

          {/* Entity */}
          <div className="space-y-2">
            <Label htmlFor="entityId" className="text-base font-medium">
              التشكيل
            </Label>
            <Select
              placeholder={
                formData.entityId ? formData.entityId : "لا يوجد تشكيل"
              }
              value={formData.entityId?.toString()}
              onValueChange={(value) => handleInputChange("entityId", value)}
              disabled={isLoading || !entities || entities.length === 0}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder={!entities || entities.length === 0 ? "لا توجد خيارات" : "اختر التشكيل"} />
              </SelectTrigger>
              <SelectContent>
                {!entities || entities.length === 0 ? (
                  <SelectItem value="no-options" disabled>
                    لا توجد خيارات
                  </SelectItem>
                ) : (
                  entities.map((entity) => (
                    <SelectItem key={entity.id} value={entity.id?.toString()}>
                      {entity.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          </div>

          {/*  Company */}
          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-base font-medium">
              اسم الشركة
            </Label>
            <Input
              id="companyName"
              placeholder={
                formData.companyName ? formData.companyName : "لا توجد شركة"
              }
              value={formData.companyName}
              onChange={(e) => handleInputChange("companyName", e.target.value)}
              disabled={isLoading}
              className="h-11"
            />
          </div>

          {/*  Department */}
          <div className="space-y-2">
            <Label htmlFor="departmentName" className="text-base font-medium">
              اسم القسم
            </Label>
            <Input
              placeholder={
                formData.departmentName
                  ? formData.departmentName
                  : "لا يوجد قسم"
              }
              id="departmentName"
              value={formData.departmentName}
              onChange={(e) =>
                handleInputChange("departmentName", e.target.value)
              }
              disabled={isLoading}
              className="h-11"
            />
          </div>

          {/* Notes */}
          <div className="space-y-2 ">
            <Label htmlFor="notes" className="text-base font-medium">
              الملاحظات
            </Label>
            <Input
              placeholder={formData.notes ? formData.notes : "لا توجد ملاحظات"}
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              disabled={isLoading}
              className="h-11"
            />
          </div>
        </div>

        <DialogFooter className="mt-8 pt-4 border-t">
          <div className="flex gap-3 w-full justify-end">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                disabled={isLoading}
                size="lg"
              >
                إلغاء
              </Button>
            </DialogClose>
            <Button
              type="button"
              onClick={handleUpdate}
              size="lg"
              className="min-w-[120px]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                  جاري الحفظ...
                </>
              ) : (
                "حفظ التغييرات"
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
