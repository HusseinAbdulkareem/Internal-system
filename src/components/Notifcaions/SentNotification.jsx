import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Send, User, Bell } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAxios } from "@/hooks/useAxios";
import { GetAllUsers, Departments } from "@/api/route";
import toast from "react-hot-toast";

export default function SentNotification({ refetch }) {
  const axios = useAxios();

  const ConfigQueryUsers = GetAllUsers(1, 1000);
  const ConfigQueryDepartments = Departments(1, 1000);

  const { data: usersDataResponse } = useQuery(ConfigQueryUsers);
  const users = usersDataResponse?.data || [];
  const { data: departmentsDataResponse } = useQuery(ConfigQueryDepartments);
  const departments = departmentsDataResponse?.data || [];

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    userId: "",
    title: "",
    message: "",
    departmentId: "",
    reportDate: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.userId) {
      toast("يجب اختيار مستخدم");
      return;
    }

    if (!formData.title || !formData.message) {
      toast("يجب إدخال العنوان والرسالة");
      return;
    }

    if (!formData.reportDate) {
      toast("يجب إدخال التاريخ");
      return;
    }

    if (!formData.departmentId) {
      toast("يجب اختيار قسم");
      return;
    }

    setIsLoading(true);
    try {
      const notificationData = {
        userIds: [Number(formData.userId)],
        title: formData.title,
        message: formData.message,
        metadata: {
          ...(formData.departmentId && {
            departmentId: Number(formData.departmentId),
          }),
          ...(formData.reportDate && { reportDate: formData.reportDate }),
        },
      };

      const response = await axios.post(
        "notifications/send-to-users",
        notificationData,
      );

      if (response.status >= 400) {
        toast(response.data?.error?.message || "حدث خطأ أثناء إرسال الإشعار");
        return;
      }

      toast("تم إرسال الإشعار بنجاح");
      if (refetch) {
        refetch();
      }
      setFormData({
        userId: "",
        title: "",
        message: "",
        departmentId: "",
        reportDate: "",
      });
    } catch (error) {
      toast(
        error.response?.data?.error?.message ||
          error.response?.data?.message ||
          "حدث خطأ أثناء إرسال الإشعار",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-2 sm:p-4 lg:p-6">
      <div className="max-w-9xl mx-auto">
        <Card>
          <CardHeader className="p-3 sm:p-6">
            <div className="flex items-center gap-2 sm:gap-3">
              <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <CardTitle className="text-lg sm:text-2xl">
                إرسال إشعار جديد
              </CardTitle>
            </div>
          </CardHeader>

          <CardContent className="p-3 sm:p-6">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* اختيار المستخدمين */}
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="users" className="text-sm sm:text-base">
                  الموظفين
                </Label>
                <Select
                  value={formData.userId}
                  onValueChange={(value) =>
                    setFormData({ ...formData, userId: value })
                  }
                  disabled={!users || users.length === 0}
                >
                  <SelectTrigger className="text-sm sm:text-base">
                    <SelectValue
                      placeholder={
                        !users || users.length === 0
                          ? "لا يوجد موظفين"
                          : "اختر موظف"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {!users || users.length === 0 ? (
                      <SelectItem value="no-users" disabled>
                        لا يوجد موظفين
                      </SelectItem>
                    ) : (
                      users.map((u) => (
                        <SelectItem key={u.id} value={u.id.toString()}>
                          {u.fullName}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* العنوان */}
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="title" className="text-sm sm:text-base">
                  عنوان الإشعار
                </Label>
                <Input
                  id="title"
                  placeholder="مثال: تنبيه تقرير يومي"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="text-sm sm:text-base"
                />
              </div>

              {/* الرسالة */}
              <div className="space-y-1.5 sm:space-y-2">
                <Label htmlFor="message" className="text-sm sm:text-base">
                  نص الإشعار
                </Label>
                <Textarea
                  id="message"
                  placeholder="مثال: يوجد تقرير يومي بالفعل لهذا القسم في هذا التاريخ."
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="text-sm sm:text-base"
                />
              </div>

              {/* معلومات إضافية */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="department" className="text-sm sm:text-base">
                    القسم
                  </Label>
                  <Select
                    value={formData.departmentId}
                    onValueChange={(value) =>
                      setFormData({ ...formData, departmentId: value })
                    }
                    disabled={!departments || departments.length === 0}
                  >
                    <SelectTrigger className="text-sm sm:text-base">
                      <SelectValue
                        placeholder={
                          !departments || departments.length === 0
                            ? "لا توجد أقسام"
                            : "اختر القسم"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {!departments || departments.length === 0 ? (
                        <SelectItem value="no-departments" disabled>
                          لا توجد أقسام
                        </SelectItem>
                      ) : (
                        departments.map((dept) => (
                          <SelectItem key={dept.id} value={dept.id.toString()}>
                            {dept.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label htmlFor="reportDate" className="text-sm sm:text-base">
                    تاريخ انشاء الاشعار
                  </Label>
                  <Input
                    id="reportDate"
                    type="date"
                    value={formData.reportDate}
                    onChange={(e) =>
                      setFormData({ ...formData, reportDate: e.target.value })
                    }
                    className="text-sm sm:text-base"
                  />
                </div>
              </div>

              {/* زر الإرسال */}
              <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setFormData({
                      userId: "",
                      title: "",
                      message: "",
                      departmentId: "",
                      reportDate: "",
                    })
                  }
                  disabled={isLoading}
                  className="w-full sm:w-auto text-sm sm:text-base"
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 text-sm sm:text-base"
                >
                  {isLoading ? (
                    "جاري الإرسال..."
                  ) : (
                    <>
                      <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                      إرسال الإشعار
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
