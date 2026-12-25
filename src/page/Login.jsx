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
      username,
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
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background:
          "linear-gradient(to bottom right, hsl(var(--background)), hsl(var(--muted)), hsl(var(--card)))",
        color: "hsl(var(--foreground))",
        fontFamily: "Cairo, Inter, sans-serif",
      }}
    >
      <Card
        className="w-full max-w-md shadow-xl border rounded-2xl"
        style={{
          background: "hsla(var(--card),0.97)",
          borderColor: "hsl(var(--border))",
        }}
      >
        <CardHeader className="flex flex-col items-center space-y-4 pb-4">
          {/* شعار دائري */}
          <CardTitle
            className="text-2xl font-extrabold tracking-tight"
            style={{ color: "hsl(var(--foreground))" }}
          >
            وزارة الصناعة والمعادن
          </CardTitle>
          <CardDescription
            className="mt-1 text-base font-medium"
            style={{ color: "hsl(var(--muted-foreground))" }}
          >
            نظام إدارة الشركات التابعة
          </CardDescription>
        </CardHeader>

        <CardContent className="px-8 pb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div className="space-y-1">
              <Label
                htmlFor="username"
                className="block text-right text-sm font-semibold"
                style={{ color: "hsl(var(--foreground))" }}
              >
                اسم المستخدم
              </Label>
              <div className="relative">
                <User
                  className="absolute right-3 top-3"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <Input
                  id="username"
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  className="w-full pr-10 pl-4 text-right border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/10 bg-transparent"
                  style={{
                    borderColor: "hsl(var(--input))",
                    color: "hsl(var(--foreground))",
                    background: "hsla(var(--card),0.92)",
                  }}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <Label
                htmlFor="password"
                className="block text-right text-sm font-semibold"
                style={{ color: "hsl(var(--foreground))" }}
              >
                كلمة المرور
              </Label>
              <div className="relative">
                <Lock
                  className="absolute right-3 top-3"
                  style={{ color: "hsl(var(--muted-foreground))" }}
                />
                <Input
                  id="password"
                  type="password"
                  placeholder="أدخل كلمة المرور"
                  className="w-full pr-10 pl-4 text-right border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/10 bg-transparent"
                  style={{
                    borderColor: "hsl(var(--input))",
                    color: "hsl(var(--foreground))",
                    background: "hsla(var(--card),0.92)",
                  }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  autoComplete="current-password"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl shadow-md transition-all duration-150 mt-6 text-base"
              style={{
                background:
                  "linear-gradient(to right, hsl(var(--primary)), hsl(var(--primary)/.8))",
                color: "hsl(var(--primary-foreground))",
              }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري تسجيل الدخول...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  تسجيل الدخول
                </>
              )}
            </Button>
          </form>

          {/* Footer */}
          <div
            className="mt-8 pt-4 border-t text-center"
            style={{ borderColor: "hsl(var(--border))" }}
          >
            <p
              className="text-xs font-medium"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              جميع الحقوق محفوظة © 2026
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
