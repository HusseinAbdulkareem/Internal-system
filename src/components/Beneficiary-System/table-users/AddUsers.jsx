import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAxios } from "@/hooks/useAxios";
import { GetAllRoles, Departments } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";

export default function AddUsers({ refetch }) {
  const axios = useAxios();
  const rolesQuery = GetAllRoles();
  const departmentsQuery = Departments(1, 1000);

  const { data: rolesData } = useQuery(rolesQuery);
  const { data: departmentsDataResponse } = useQuery(departmentsQuery);
  const departmentsData = departmentsDataResponse?.data || [];

  const [Loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    fullName: "",
    email: "",
    phone: "",
    age: "",
    address: "",
    graduation: "",
    jobTitle: "",
    gender: "",
    password: "",
    roleId: "",
    departmentId: "",
  });

  const resetForm = () => {
    setFormData({
      username: "",
      fullName: "",
      email: "",
      phone: "",
      age: "",
      address: "",
      graduation: "",
      jobTitle: "",
      gender: "",
      password: "",
      roleId: "",
      departmentId: "",
    });
  };

  const handleOpenChange = (isOpen) => {
    setOpen(isOpen);
    if (!isOpen) {
      resetForm();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(
      formData.username
    );

    if (hasArabic) {
      toast("اسم المستخدم لا يمكن أن يحتوي على أحرف عربية");
      return;
    }

    setLoading(true);
    try {
      const dataToSend = {
        ...formData,
        age: formData.age ? Number(formData.age) : undefined,
        roleId: Number(formData.roleId),
        departmentId: Number(formData.departmentId),
      };

      const response = await axios.post("users", dataToSend);

      if (response.status >= 400) {
        toast(response.data?.error?.message || "حدث خطأ أثناء إنشاء المستخدم");
        return;
      }

      refetch();
      setOpen(false);
      resetForm();
    } catch (error) {
      const errorMsg = error.response?.data?.error?.message;

      ("حدث خطأ أثناء إنشاء المستخدم");
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>إضافة مستخدم جديد</Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <form onSubmit={handleSubmit}>
          <DialogHeader className="text-center mb-8 underline">
            <DialogTitle className="text-center">إضافة مستخدم جديد</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="username">اسم المستخدم</Label>
              <Input
                id="username"
                name="username"
                required
                value={formData.username}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, username: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="fullName">الاسم الكامل</Label>
              <Input
                id="fullName"
                name="fullName"
                required
                value={formData.fullName}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="email">البريد الإلكتروني</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <Input
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, phone: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="age">العمر</Label>
              <Input
                id="age"
                name="age"
                type="number"
                value={formData.age}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, age: e.target.value }))
                }
                required
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="address">العنوان</Label>
              <Input
                id="address"
                name="address"
                value={formData.address}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, address: e.target.value }))
                }
                required
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="graduation">التحصيل الدراسي</Label>
              <Input
                id="graduation"
                name="graduation"
                value={formData.graduation}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    graduation: e.target.value,
                  }))
                }
                required
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="jobTitle">المسمى الوظيفي</Label>
              <Input
                id="jobTitle"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, jobTitle: e.target.value }))
                }
                required
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="gender">الجنس</Label>
              <Select
                value={formData.gender}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, gender: value }))
                }
                required
              >
                <SelectTrigger>
                  <SelectValue required placeholder="اختر الجنس" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">ذكر</SelectItem>
                  <SelectItem value="female">أنثى</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, password: e.target.value }))
                }
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="roleId">الدور</Label>
              <Select
                value={formData.roleId}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, roleId: value }))
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر الدور" />
                </SelectTrigger>
                <SelectContent>
                  {rolesData?.map((role) => (
                    <SelectItem
                      key={role.id}
                      value={role.id.toString()}
                      required
                    >
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="departmentId">القسم</Label>
              <Select
                value={formData.departmentId}
                onValueChange={(value) =>
                  setFormData((prev) => ({ ...prev, departmentId: value }))
                }
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="اختر القسم" />
                </SelectTrigger>
                <SelectContent>
                  {departmentsData?.map((dept) => (
                    <SelectItem
                      key={dept.id}
                      value={dept.id.toString()}
                      required
                    >
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter className="mt-6">
            <div className="flex justify-between gap-4 items-center w-full">
              <Button type="submit" disabled={Loading}>
                {Loading ? "جاري الإضافة..." : "اضافة المستخدم"}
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
