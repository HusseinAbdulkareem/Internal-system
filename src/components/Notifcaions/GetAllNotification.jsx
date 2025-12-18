import { useContext, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  Calendar,
  User,
  Briefcase,
  Send,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useAxios } from "@/hooks/useAxios";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Error from "@/components/ui/Error";
import { Departments } from "@/api/route";
import { Context } from "@/hooks/Context";
import DeleteNotifcaion from "@/components/Notifcaions/DeleteNotifcaion";

export default function GetAllNotification() {
  const axios = useAxios();
  const { userType } = useContext(Context);
  const ConfigQueryDepartmentId = Departments(1, 1000);
  const { data: departmentsDataResponse } = useQuery(ConfigQueryDepartmentId);
  const departments = departmentsDataResponse?.data || [];

  const [page, setPage] = useState(1);
  const limit = 10;

  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["notifications", page],
    queryFn: async () => {
      const response = await axios.get(
        `notifications?page=${page}&limit=${limit}`
      );
      return response.data?.data || {};
    },
  });

  const notifications = data?.notifications || [];
  const pagination = data?.page
    ? {
        page: data.page,
        totalPages: data.totalPages,
        total: data.total,
      }
    : null;

  const getDepartmentName = (departmentId) => {
    const department = departments?.find((d) => d.id === departmentId);
    return department?.name || "قسم غير معروف";
  };

  if (isLoading) {
    return (
      <div className="w-full p-6">
        <LoadingScreen />
      </div>
    );
  }

  if (isError) {
    return <Error showHomeButton />;
  }

  return (
    <div className="p-2 sm:p-4 lg:p-6">
      <div className="max-w-7xl mx-auto ">
        <Card>
          <CardHeader className="p-3 sm:p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                <CardTitle className="text-lg sm:text-2xl">الإشعارات</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-2 sm:space-y-3 p-3 sm:p-6">
            {notifications?.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <Bell className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">لا توجد إشعارات</p>
              </div>
            ) : (
              notifications?.map((notification) => (
                <Card
                  key={notification.id}
                  className={`${
                    notification.isRead
                      ? "border-r-muted-foreground"
                      : "border-r-primary"
                  } border-r-4 transition-all hover:shadow-md `}
                >
                  <CardContent className="p-3 grid sm:p-4">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                      <div className="flex-1 space-y-2  sm:space-y-3 w-full">
                        <div>
                          <h3 className="font-bold text-base sm:text-lg text-primary">
                            {notification.metadata?.title || "إشعار"}
                          </h3>
                        </div>

                        <div>
                          <p className="text-sm   sm:text-base text-foreground">
                            {notification.message}
                          </p>
                        </div>

                        {/* معلومات إضافية */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>{notification.user?.fullName}</span>
                          </div>

                          {notification.metadata?.departmentId && (
                            <div className="flex items-center gap-1">
                              <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>
                                {getDepartmentName(
                                  notification.metadata.departmentId
                                )}
                              </span>
                            </div>
                          )}

                          {notification.createdByUser && (
                            <div className="flex items-center gap-1">
                              <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span>
                                من: {notification.createdByUser.fullName}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>
                              {new Date(
                                notification.createdAt
                              ).toLocaleDateString("ar-EG", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              })}
                            </span>
                          </div>
                        </div>
                      </div>

                      {(userType === "Super Admin" || userType === "Admin") && (
                        <div className="flex sm:flex-col gap-2 w-full sm:w-auto justify-end sm:justify-start">
                          <DeleteNotifcaion
                            data={notification}
                            refetch={refetch}
                          />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-6 py-4 sm:py-6 rounded-b-xl border-t max-w-7xl mx-auto">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-xs sm:text-sm"
          >
            <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">السابق</span>
            <span className="sm:hidden">←</span>
          </Button>
          <span className="text-xs sm:text-sm md:text-base font-semibold px-2 sm:px-4 py-1 sm:py-2 rounded shadow whitespace-nowrap">
            صفحة {pagination.page} من {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= pagination.totalPages}
            onClick={() =>
              setPage((p) => Math.min(pagination.totalPages, p + 1))
            }
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-xs sm:text-sm"
          >
            <span className="hidden sm:inline">التالي</span>
            <span className="sm:hidden">→</span>
            <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
