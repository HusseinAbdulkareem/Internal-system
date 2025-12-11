import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Calendar, Clock } from "lucide-react";
import { useAxios } from "@/hooks/useAxios";
import { Departments } from "@/api/route";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { translateErrorMessage } from "@/api/apiStatus";
export default function CreateReport() {
  const queryConfig = Departments();
  const { data, isLoading, isError } = useQuery(queryConfig);
  const axios = useAxios();

  const Department = data || [];

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const [formData, setFormData] = useState({
    date: getTodayDate(),
    departmentId: "",
    tasks: [
      {
        taskName: "",
        description: "",
        startTime: "08:00",
        endTime: "15:00",
        notes: "",
        actionTaken: "",
      },
    ],
    suggestions: "",
    complaints: "",
    obstacles: "",
    overtimeWork: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const newDate = getTodayDate();
      if (formData.date !== newDate) {
        setFormData((prev) => ({
          ...prev,
          date: newDate,
        }));
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [formData.date]);

  const createReportMutation = useMutation({
    mutationFn: async (reportData) => {
      await axios.post("daily-reports", reportData);
    },

    onSuccess: () => {
      toast.success("تم إنشاء التقرير اليومي بنجاح");
      setFormData({
        date: getTodayDate(),
        departmentId: "",
        tasks: [
          {
            taskName: "",
            description: "",
            startTime: "08:00",
            endTime: "15:00",
            notes: "",
            actionTaken: "",
          },
        ],
        suggestions: "",
        complaints: "",
        obstacles: "",
        overtimeWork: "",
      });
    },
    onError: (error) => {
      const backendMsg =
        error.response?.data?.error?.message ||
        error.response?.data?.message ||
        "حدث خطأ أثناء إنشاء التقرير";
      const errorMsg = translateErrorMessage(backendMsg);
      toast.error(errorMsg);
    },
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleTaskChange = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task, i) =>
        i === index ? { ...task, [field]: value } : task
      ),
    }));
  };

  const addTask = () => {
    setFormData((prev) => ({
      ...prev,
      tasks: [
        ...prev.tasks,
        {
          taskName: "",
          description: "",
          startTime: "08:00",
          endTime: "15:00",
          notes: "",
          actionTaken: "",
        },
      ],
    }));
  };

  const removeTask = (index) => {
    if (formData.tasks.length > 1) {
      setFormData((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((_, i) => i !== index),
      }));
    }
  };

  const validateFormData = () => {
    if (!formData.departmentId || formData.departmentId === "") {
      toast.error("يرجى اختيار القسم");
      return false;
    }

    const hasValidTask = formData.tasks.some(
      (task) => task.taskName.trim() !== "" && task.description.trim() !== ""
    );

    if (!hasValidTask) {
      toast.error("يرجى إضافة مهمة واحدة على الأقل بالاسم والوصف");
      return false;
    }

    for (let i = 0; i < formData.tasks.length; i++) {
      const task = formData.tasks[i];

      if (task.taskName.trim() !== "" && task.description.trim() !== "") {
        if (!task.startTime || task.startTime === "") {
          toast.error(`يرجى إضافة وقت البداية للمهمة ${i + 1}`);
          return false;
        }

        if (!task.endTime || task.endTime === "") {
          toast.error(`يرجى إضافة وقت النهاية للمهمة ${i + 1}`);
          return false;
        }
      }
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateFormData()) {
      return;
    }

    const reportData = {
      date: formData.date,
      departmentId: parseInt(formData.departmentId),
      tasks: formData.tasks
        .filter((task) => task.taskName && task.description)
        .map((task) => ({
          taskName: task.taskName,
          description: task.description,
          startTime: task.startTime || undefined,
          endTime: task.endTime || undefined,
          notes: task.notes || undefined,
          actionTaken: task.actionTaken || undefined,
        })),
      suggestions: formData.suggestions || "None",
      complaints: formData.complaints || "None",
      obstacles: formData.obstacles || "None",
      overtimeWork: formData.overtimeWork || "None",
    };

    createReportMutation.mutate(reportData);
  };

  const handleCancel = () => {
    setFormData({
      date: getTodayDate(),
      departmentId: "",
      tasks: [
        {
          taskName: "",
          description: "",
          startTime: "08:00",
          endTime: "15:00",
          notes: "",
          actionTaken: "",
        },
      ],
      suggestions: "",
      complaints: "",
      obstacles: "",
      overtimeWork: "",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 ">
      <div className="max-w-7xl mx-auto rounded-xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl text-center">
              إنشاء تقرير يومي
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                {/* التاريخ والقسم */}
                <div className="grid grid-cols-2 items-center gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      التاريخ
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      className="w-full bg-muted cursor-not-allowed"
                      value={formData.date}
                      disabled
                      readOnly
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="department">القسم</Label>
                    <Select
                      value={formData.departmentId}
                      onValueChange={(value) =>
                        handleInputChange("departmentId", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="اختر القسم" />
                      </SelectTrigger>
                      <SelectContent>
                        {isLoading ? (
                          <SelectItem value="loading" disabled>
                            جاري التحميل...
                          </SelectItem>
                        ) : isError ? (
                          <SelectItem value="error" disabled>
                            حدث خطأ في تحميل الأقسام
                          </SelectItem>
                        ) : (
                          Department.map((dept) => (
                            <SelectItem
                              key={dept.id}
                              value={dept.id.toString()}
                            >
                              {dept.name}
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* المهام */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-lg font-semibold">المهام</Label>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addTask}
                      className="flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      إضافة مهمة
                    </Button>
                  </div>

                  {formData.tasks.map((task, index) => (
                    <Card key={index} className="bg-muted/50">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <Label className="font-semibold">
                            المهمة {index + 1}
                          </Label>
                          {formData.tasks.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeTask(index)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                          <div className="space-y-2">
                            <Label>اسم المهمة</Label>
                            <Textarea
                              placeholder="مثال: مراجعة الكود"
                              value={task.taskName}
                              onChange={(e) =>
                                handleTaskChange(
                                  index,
                                  "taskName",
                                  e.target.value
                                )
                              }
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>الوصف</Label>
                            <Textarea
                              placeholder="وصف تفصيلي للمهمة..."
                              rows={3}
                              value={task.description}
                              onChange={(e) =>
                                handleTaskChange(
                                  index,
                                  "description",
                                  e.target.value
                                )
                              }
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3 mt-2">
                            <div className="space-y-2">
                              <Label className="flex items-center gap-2">
                                وقت البدء
                              </Label>
                              <Input
                                type="time"
                                value={task.startTime}
                                onChange={(e) =>
                                  handleTaskChange(
                                    index,
                                    "startTime",
                                    e.target.value
                                  )
                                }
                              />
                            </div>

                            <div className="space-y-2">
                              <Label className="flex items-center gap-2">
                                وقت الانتهاء
                              </Label>
                              <Input
                                type="time"
                                value={task.endTime}
                                onChange={(e) =>
                                  handleTaskChange(
                                    index,
                                    "endTime",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-2">
                              <Label>ملاحظات</Label>
                              <Textarea
                                placeholder="ملاحظات إضافية..."
                                rows={2}
                                value={task.notes}
                                onChange={(e) =>
                                  handleTaskChange(
                                    index,
                                    "notes",
                                    e.target.value
                                  )
                                }
                              />
                            </div>

                            <div className="space-y-2">
                              <Label>الإجراء المتخذ</Label>
                              <Textarea
                                placeholder="الإجراءات التي تم اتخاذها..."
                                rows={2}
                                value={task.actionTaken}
                                onChange={(e) =>
                                  handleTaskChange(
                                    index,
                                    "actionTaken",
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="space-y-4">
                  <Label className="text-lg font-semibold">
                    معلومات إضافية
                  </Label>

                  <div className="grid grid-cols-2 gap-4">
                    {/* الاقتراحات */}
                    <div className="space-y-2">
                      <Label htmlFor="suggestions">الاقتراحات</Label>
                      <Textarea
                        id="suggestions"
                        placeholder="اقتراحاتك لتحسين العمل..."
                        rows={3}
                        value={formData.suggestions}
                        onChange={(e) =>
                          handleInputChange("suggestions", e.target.value)
                        }
                      />
                    </div>

                    {/* الشكاوي */}
                    <div className="space-y-2">
                      <Label htmlFor="complaints">الشكاوي</Label>
                      <Textarea
                        id="complaints"
                        placeholder="الشكاوي إن وجدت..."
                        rows={3}
                        value={formData.complaints}
                        onChange={(e) =>
                          handleInputChange("complaints", e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* العقبات */}
                    <div className="space-y-2">
                      <Label htmlFor="obstacles">العقبات</Label>
                      <Textarea
                        id="obstacles"
                        placeholder="العقبات التي واجهتك..."
                        rows={3}
                        value={formData.obstacles}
                        onChange={(e) =>
                          handleInputChange("obstacles", e.target.value)
                        }
                      />
                    </div>

                    {/* العمل الإضافي */}
                    <div className="space-y-2">
                      <Label htmlFor="overtimeWork">العمل الإضافي</Label>
                      <Textarea
                        id="overtimeWork"
                        placeholder="تفاصيل العمل الإضافي إن وجد..."
                        rows={3}
                        value={formData.overtimeWork}
                        onChange={(e) =>
                          handleInputChange("overtimeWork", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </div>

                {/* أزرار الإرسال */}
                <div className="flex justify-end gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancel}
                    disabled={createReportMutation.isPending}
                  >
                    إلغاء
                  </Button>
                  <Button
                    type="submit"
                    className="min-w-[120px]"
                    disabled={createReportMutation.isPending}
                  >
                    {createReportMutation.isPending
                      ? "جاري الإنشاء..."
                      : "إنشاء التقرير"}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
