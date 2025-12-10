import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Bell } from "lucide-react";

function Notifications() {
  return (
    <div>
      {/* الإشعارات */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-muted transition-colors"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background animate-pulse" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-80 max-h-[400px] overflow-y-auto"
        >
          <div className="p-4 border-b">
            <h3 className="font-semibold text-base mb-1">الإشعارات</h3>
            <p className="text-xs text-muted-foreground">
              لديك 3 إشعارات جديدة
            </p>
          </div>

          <div className="divide-y">
            <div className="flex gap-3 p-4 hover:bg-muted/50 cursor-pointer transition-colors">
              <div className="h-2 w-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">طلب جديد</p>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  تم إضافة طلب جديد #ORD-123 من قبل أحمد محمد
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  منذ 5 دقائق
                </p>
              </div>
            </div>

            <div className="flex gap-3 p-4 hover:bg-muted/50 cursor-pointer transition-colors">
              <div className="h-2 w-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">تم التسليم</p>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  الطلب #ORD-120 تم تسليمه بنجاح للعميل
                </p>
                <p className="text-xs text-muted-foreground mt-1">منذ ساعة</p>
              </div>
            </div>

            <div className="flex gap-3 p-4 hover:bg-muted/50 cursor-pointer transition-colors">
              <div className="h-2 w-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">تحديث الحالة</p>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  تم تحديث حالة الطلب #ORD-118 إلى قيد الشحن
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  منذ 3 ساعات
                </p>
              </div>
            </div>
          </div>

          <DropdownMenuSeparator />
          <div className="p-2">
            <Button variant="ghost" size="sm" className="w-full">
              عرض جميع الإشعارات
            </Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export default Notifications;
