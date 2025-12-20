import { useContext, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bell,
  Calendar,
  User,
  Briefcase,
  Send,
} from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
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
        <div className="flex items-center justify-center py-4 sm:py-6 max-w-7xl mx-auto">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className={
                    page <= 1
                      ? "pointer-events-none opacity-50 bg-green-900 text-white"
                      : "cursor-pointer bg-green-900 text-white hover:bg-green-800"
                  }
                />
              </PaginationItem>

              {[...Array(pagination.totalPages)].map((_, i) => {
                const pageNumber = i + 1;
                if (
                  pageNumber === 1 ||
                  pageNumber === pagination.totalPages ||
                  (pageNumber >= page - 1 && pageNumber <= page + 1)
                ) {
                  return (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        onClick={() => setPage(pageNumber)}
                        isActive={page === pageNumber}
                        className={
                          page === pageNumber
                            ? "cursor-pointer m-2 rounded-full bg-green-900 text-white hover:bg-green-800"
                            : "cursor-pointer m-2 rounded-full hover:bg-green-100"
                        }
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  );
                } else if (pageNumber === page - 2 || pageNumber === page + 2) {
                  return (
                    <PaginationItem key={pageNumber}>
                      <span className="px-4">...</span>
                    </PaginationItem>
                  );
                }
                return null;
              })}

              <PaginationItem>
                <PaginationNext
                  onClick={() =>
                    setPage((p) => Math.min(pagination.totalPages, p + 1))
                  }
                  className={
                    page >= pagination.totalPages
                      ? "pointer-events-none opacity-50 bg-green-900 text-white"
                      : "cursor-pointer bg-green-900 text-white hover:bg-green-800"
                  }
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      )}
    </div>
  );
}
