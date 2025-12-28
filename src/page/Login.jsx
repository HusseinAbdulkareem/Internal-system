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
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border">
        <CardHeader className="text-center space-y-4 pb-8">
          <div>
            <CardTitle className="text-2xl font-bold text-foreground">
              وزارة الصناعة والمعادن
            </CardTitle>
            <CardDescription className="text-muted-foreground mt-2">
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
                className="block text-right text-sm text-foreground font-medium"
              >
                اسم المستخدم
              </Label>
              <div className="relative">
                <User className="absolute right-3 top-3 text-muted-foreground w-5 h-5" />
                <Input
                  id="username"
                  type="text"
                  placeholder="أدخل اسم المستخدم"
                  className="w-full pr-10 pl-4 text-right border-input focus:border-primary focus:ring-ring"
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
                className="block text-right text-sm text-foreground font-medium"
              >
                كلمة المرور
              </Label>
              <div className="relative">
                <Lock className="absolute right-3 top-3 text-muted-foreground w-5 h-5" />
                <Input
                  id="password"
                  type="password"
                  placeholder="أدخل كلمة المرور"
                  className="w-full pr-10 pl-4 text-right border-input focus:border-primary focus:ring-ring"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-sidebar-primary hover:bg-primary text-primary-foreground py-5 mt-6"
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
          <div className="mt-6 pt-4 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              جمهورية العراق - وزارة الصناعة والمعادن
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
