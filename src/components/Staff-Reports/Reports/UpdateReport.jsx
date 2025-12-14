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
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Trash } from "lucide-react";
import { useState } from "react";
import { useAxios } from "@/hooks/useAxios";
import toast from "react-hot-toast";

export default function UpdateReport({ data, refetch }) {
  const axios = useAxios();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    suggestions: data?.suggestions || "",
    complaints: data?.complaints || "",
    obstacles: data?.obstacles || "",
    overtimeWork: data?.overtimeWork || "",
    taskName: data?.tasks?.[0]?.taskName || "",
    description: data?.tasks?.[0]?.description || "",
    startTime: data?.tasks?.[0]?.startTime || "",
    endTime: data?.tasks?.[0]?.endTime || "",
    notes: data?.tasks?.[0]?.notes || "",
    actionTaken: data?.tasks?.[0]?.actionTaken || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    const updateData = {
      suggestions: formData.suggestions || "None",
      complaints: formData.complaints || "None",
      obstacles: formData.obstacles || "None",
      overtimeWork: formData.overtimeWork || "None",
      tasks: [
        {
          id: data?.tasks?.[0]?.id,
          taskName: formData.taskName,
          description: formData.description,
          startTime: formData.startTime,
          endTime: formData.endTime,
          notes: formData.notes || undefined,
          actionTaken: formData.actionTaken || undefined,
        },
      ],
    };

    try {
      const response = await axios.put(`daily-reports/${data.id}`, updateData);

      if (response.status >= 400) {
        toast(
          response.data?.error?.message || "حدث خطأ أثناء تحديث التقرير"
        );
        return;
      }

      toast("تم تحديث التقرير بنجاح");
      refetch();
      setOpen(false);
    } catch (error) {
      toast(
        error.response?.data?.error?.message ||
          error.response?.data?.message ||
          "حدث خطأ أثناء تحديث التقرير"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Edit2 />
        </Button>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[750px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle>تعديل التقرير اليومي</DialogTitle>
          <DialogDescription>
            التقرير اليومي للموظف {data?.user?.fullName}
          </DialogDescription>
        </DialogHeader>

        <div className="  gap-4 py-4">
          {/* التاريخ و الوقت */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="startTime">وقت البداية</Label>
                <Input
                  id="startTime"
                  name="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="endTime">وقت النهاية</Label>
                <Input
                  id="endTime"
                  name="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/*  information task */}
          <div className="grid gap-2 mt-8">
            <Label htmlFor="taskName">اسم المهمة</Label>
            <Input
              id="taskName"
              name="taskName"
              value={formData.taskName}
              onChange={handleChange}
              placeholder="أدخل اسم المهمة"
            />
          </div>

          {/* description and notes */}
          <div className="grid grid-cols-1  gap-3 mt-6">
            <div className="grid gap-2">
              <Label htmlFor="description">الوصف</Label>
              <Textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="أدخل وصف المهمة"
                rows={3}
              />
            </div>

            <div className="grid gap-2 mt-4">
              <Label htmlFor="notes">الملاحظات</Label>
              <Textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="أدخل الملاحظات"
              />
            </div>
          </div>
        </div>

        {/* معلومات إضافية */}
        <div className="border-t pt-4">
          <h3 className="font-semibold mb-3">معلومات إضافية</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="suggestions">الاقتراحات</Label>
              <Textarea
                id="suggestions"
                name="suggestions"
                value={formData.suggestions}
                onChange={handleChange}
                placeholder="أدخل الاقتراحات"
                rows={2}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="complaints">الشكاوي</Label>
              <Textarea
                id="complaints"
                name="complaints"
                value={formData.complaints}
                onChange={handleChange}
                placeholder="أدخل الشكاوي"
                rows={2}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="obstacles">المعوقات</Label>
              <Textarea
                id="obstacles"
                name="obstacles"
                value={formData.obstacles}
                onChange={handleChange}
                placeholder="أدخل المعوقات"
                rows={2}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="overtimeWork">العمل الإضافي</Label>
              <Textarea
                id="overtimeWork"
                name="overtimeWork"
                value={formData.overtimeWork}
                onChange={handleChange}
                placeholder="أدخل معلومات العمل الإضافي"
                rows={2}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 mt-3">
          <Button type="submit" onClick={handleSubmit} disabled={loading}>
            {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
          </Button>
          <DialogClose asChild>
            <Button variant="outline" type="button" disabled={loading}>
              إلغاء
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
