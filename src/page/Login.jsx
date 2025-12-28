import React, { useContext, useState } from "react";
import { Lock, LogIn, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAxios } from "@/hooks/useAxios";
import { useNavigate } from "react-router-dom";
import { Context } from "@/hooks/Context";
import toast from "react-hot-toast";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { setToken, setUserToken } = useContext(Context);
  const axios = useAxios();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // التحقق من الحقول الفارغة
    if (username.trim() === "" || password.trim() === "") {
      toast("يرجى ملء جميع الحقول");
      return;
    }

    // التحقق من الأحرف العربية
    const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(
      username
    );

    if (hasArabic) {
      toast("اسم المستخدم لا يمكن أن يحتوي على أحرف عربية");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post("/auth/login", {
        username,
        password,
      });

      if (response.status === 200 || response.status === 201) {
        setToken(response.data?.data?.accessToken);
        setUserToken(response.data?.data);
        toast("تم تسجيل الدخول بنجاح", { duration: 700 });

        navigate("/");
      } else if (response.status === 400 || response.status === 401) {
        toast("اسم المستخدم أو كلمة المرور غير صحيحة");
      } else if (response.status === 403) {
        toast("ليس لديك إذن بالوصول");
      } else if (response.status === 404) {
        toast("المورد غير موجود");
      } else if (response.status === 500) {
        toast("حدث خطأ في الخادم");
      } else {
        toast("حدث خطأ غير متوقع");
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast("فشل تسجيل الدخول، يرجى التحقق من البيانات");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-slate-200">
        <CardHeader className="text-center space-y-4 pb-8">
          {/* شعار وزارة الصناعة */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-slate-700 rounded-lg flex items-center justify-center shadow-md">
              <svg
                className="w-12 h-12 text-amber-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3"
                />
              </svg>
            </div>
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-slate-300">
              وزارة الصناعة والمعادن
            </CardTitle>
            <CardDescription className="text-slate-600 mt-2">
              نظام إدارة الشركات التابعة
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="block text-right text-sm text-slate-700 font-medium"
              >
                اسم المستخدم
              </Label>
              <div className="relative">
                <User className="absolute right-3 top-3 text-slate-400 w-5 h-5" />
                <Input
                  id="username"
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  className="w-full pr-10 pl-4 text-right border-slate-300 focus:border-slate-500 focus:ring-slate-500"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="block text-right text-sm text-slate-700 font-medium"
              >
                كلمة المرور
              </Label>
              <div className="relative">
                <Lock className="absolute right-3 top-3 text-slate-400 w-5 h-5" />
                <Input
                  id="password"
                  type="password"
                  placeholder="أدخل كلمة المرور"
                  className="w-full pr-10 pl-4 text-right border-slate-300 focus:border-slate-500 focus:ring-slate-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-slate-700 hover:bg-slate-800 text-white py-5 mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  جاري تسجيل الدخول...
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  تسجيل الدخول
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-4 border-t border-slate-200 text-center">
            <p className="text-xs text-slate-500">
              جمهورية العراق - وزارة الصناعة والمعادن
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
