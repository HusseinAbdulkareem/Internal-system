import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Bell, Calendar, User, Briefcase, Send } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAxios } from "@/hooks/useAxios";
import { Link } from "react-router-dom";
import { Departments } from "@/api/route";

export default function NotificationTopBar() {
  const axios = useAxios();
  const ConfigQueryDepartmentId = Departments(1, 1000);
  const { data: departmentsDataResponse } = useQuery(ConfigQueryDepartmentId);
  const departments = departmentsDataResponse?.data || [];

  const { data: notifications } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      const response = await axios.get("notifications");
      return response.data?.data?.notifications || [];
    },
    refetchInterval: 30000,
  });

  const unreadCount = notifications?.filter((n) => !n.isRead).length || 0;

  const getDepartmentName = (departmentId) => {
    const department = departments?.find((d) => d.id === departmentId);
    return department?.name || "غير محدد";
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-muted transition-colors"
        >
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]"
            >
              {unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        dir="rtl"
        className="w-80 max-h-[600px] overflow-y-auto"
      >
        {/* Header */}
        <div className="p-4 border-b sticky top-0 bg-background z-10">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-base">الإشعارات</h3>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="text-xs">
                {unreadCount}
              </Badge>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="divide-y">
          {notifications?.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">لا توجد إشعارات</p>
            </div>
          ) : (
            notifications?.slice(0, 3).map((notification) => (
              <div
                key={notification.id}
                className={`p-4 hover:bg-muted/50 cursor-pointer transition-colors ${
                  !notification.isRead ? "bg-primary/5" : ""
                }`}
              >
                <div className="space-y-2">
                  {/* العنوان */}
                  <h3 className="font-bold text-sm text-primary line-clamp-1">
                    {notification.metadata?.title || "إشعار"}
                  </h3>

                  {/* الرسالة */}
                  <p className="text-xs text-foreground line-clamp-2">
                    {notification.message}
                  </p>

                  {/* معلومات إضافية */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    {/* اسم الموظف */}
                    <div className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      <span>{notification.user?.fullName}</span>
                    </div>

                    {/* القسم */}
                    {notification.metadata?.departmentId && (
                      <div className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        <span>
                          {getDepartmentName(
                            notification.metadata.departmentId
                          )}
                        </span>
                      </div>
                    )}

                    {/* اسم المرسل */}
                    {notification.createdByUser && (
                      <div className="flex items-center gap-1">
                        <Send className="w-3 h-3" />
                        <span>من: {notification.createdByUser.fullName}</span>
                      </div>
                    )}

                    {/* التاريخ */}
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {new Date(notification.createdAt).toLocaleDateString(
                          "ar-EG",
                          {
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <DropdownMenuSeparator />
        <div className="p-2">
          <Link to="/notifaction">
            <Button variant="ghost" size="sm" className="w-full">
              عرض جميع الإشعارات
            </Button>
          </Link>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
