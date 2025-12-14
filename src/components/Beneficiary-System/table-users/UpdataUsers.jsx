import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAxios } from "@/hooks/useAxios";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pencil } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import toast from "react-hot-toast";
export default function UpdataUsers({ data, refetch }) {
  const axios = useAxios();
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState(data.username || "");
  const [fullName, setFullName] = useState(data.fullName || "");
  const [email, setEmail] = useState(data.email || "");
  const [phone, setPhone] = useState(data.phone || "");
  const [age, setAge] = useState(data.age || "");
  const [address, setAddress] = useState(data.address || "");
  const [graduation, setGraduation] = useState(data.graduation || "");
  const [jobTitle, setJobTitle] = useState(data.jobTitle || "");
  const [gender, setGender] = useState(data.gender || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handlerUpdateUser = async () => {
    setLoading(true);
    try {
      const response = await axios.put(`users/${data.id || data._id}`, {
        email,
        password,
        username,
        fullName,
        phone,
        age,
        address,
        graduation,
        jobTitle,
        gender,
      });

      if (
        response.status === 400 ||
        response.status === 401 ||
        response.status === 403 ||
        response.status === 404 ||
        response.status === 500
      ) {
        toast(response.data?.error?.message);
        return;
      }

      refetch();
      setOpen(false);
    } catch {
      toast("حدث خطأ أثناء تحديث المستخدم!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md">
          <Pencil className="ml-1 h-4 w-4" />
          تعديل مستخدم
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px]" dir="rtl">
        <DialogHeader className="text-center mb-8 underline ">
          <h1 className="text-center">تحديث مستخدم جديد</h1>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-3">
            <Label htmlFor="username">اسم المستخدم</Label>
            <Input
              id="username"
              name="اسم المستخدم"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="fullName">الاسم الكامل</Label>
            <Input
              id="fullName"
              name="الاسم الكامل"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input
              id="email"
              name="البريد الإلكتروني"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="phone">رقم الهاتف</Label>
            <Input
              id="phone"
              name="رقم الهاتف"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="age">العمر</Label>
            <Input
              id="age"
              name="العمر"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="address">العنوان</Label>
            <Input
              id="address"
              name="العنوان"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="graduation">التحصيل الدراسي</Label>
            <Input
              id="graduation"
              name="التحصيل الدراسي"
              value={graduation}
              onChange={(e) => setGraduation(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="jobTitle">المسمى الوظيفي</Label>
            <Input
              id="jobTitle"
              name="المسمى الوظيفي"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="gender">الجنس</Label>
            <Select value={gender} onValueChange={setGender} required>
              <SelectTrigger>
                <SelectValue placeholder="اختر الجنس" />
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
              name="كلمة المرور"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="mt-6">
          <div className="  flex justify-between  gap-4 items-center">
            <Button
              type="submit"
              onClick={handlerUpdateUser}
              disabled={loading}
            >
              {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
            </Button>

            <DialogClose asChild>
              <Button variant="outline"> اغلاق </Button>
            </DialogClose>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
