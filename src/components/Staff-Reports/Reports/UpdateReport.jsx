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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit2 } from "lucide-react";
import { useState } from "react";
import { useAxios } from "@/hooks/useAxios";
import toast from "react-hot-toast";
import { Card, CardContent } from "@/components/ui/card";

export default function UpdateReport({ data, refetch }) {
  const axios = useAxios();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    suggestions: data?.suggestions || "",
    complaints: data?.complaints || "",
    obstacles: data?.obstacles || "",
    overtimeWork: data?.overtimeWork || "",
    notes: data?.notes || "",
    actionTaken: data?.actionTaken || "",
    tasks: data?.tasks?.map((task) => ({
      id: task.id,
      taskName: task.taskName || "",
      description: task.description || "",
    })) || [
      {
        taskName: "",
        description: "",
      },
    ],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleTaskChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task, i) =>
        i === index ? { ...task, [field]: value } : task
      ),
    }));
  };

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    const updateData = {
      suggestions: formData.suggestions || "",
      complaints: formData.complaints || "",
      obstacles: formData.obstacles || "",
      overtimeWork: formData.overtimeWork || "",
      notes: formData.notes || "",
      actionTaken: formData.actionTaken || "",
      tasks: formData.tasks
        .filter((task) => task.taskName && task.description)
        .map((task) => ({
          id: task.id || undefined,
          taskName: task.taskName,
          description: task.description,
        })),
    };

    try {
      const response = await axios.put(`daily-reports/${data.id}`, updateData);

      if (response.status >= 400) {
        toast(response.data?.error?.message || "حدث خطأ أثناء تحديث التقرير");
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
        className="sm:max-w-[900px] max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle>تعديل التقرير اليومي</DialogTitle>
          <DialogDescription>
            التقرير اليومي للموظف {data?.user?.fullName}
          </DialogDescription>
        </DialogHeader>

        <div className="gap-4 py-4">
          {/* المهام */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <Label className="text-lg font-semibold">المهام</Label>
            </div>

            {formData.tasks.map((task, index) => (
              <Card key={index}>
                <CardContent className="p-4 space-y-3 border border-gray-600 rounded-lg">
                  <div className="flex items-center justify-between">
                    <Label className="font-semibold">المهمة {index + 1}</Label>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <div className="space-y-2">
                      <Label>
                        اسم المهمة <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        placeholder="مثال: مراجعة الكود"
                        value={task.taskName}
                        onChange={(e) =>
                          handleTaskChange(index, "taskName", e.target.value)
                        }
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>
                        الوصف <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        placeholder="وصف تفصيلي للمهمة..."
                        rows={3}
                        value={task.description}
                        onChange={(e) =>
                          handleTaskChange(index, "description", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <hr className="my-6" />

          {/* الملاحظات والإجراءات */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="grid gap-2">
              <Label htmlFor="notes">الملاحظات</Label>
              <Textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="أدخل الملاحظات"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="actionTaken">الإجراء المتخذ</Label>
              <Textarea
                id="actionTaken"
                name="actionTaken"
                value={formData.actionTaken}
                onChange={handleChange}
                placeholder="أدخل الإجراء المتخذ"
                rows={3}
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
