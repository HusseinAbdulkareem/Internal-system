import { useContext, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Calendar, User, Briefcase } from "lucide-react";
import { GetAllDailyReports } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ReportDeatils from "@/components/Staff-Reports/Reports/ReportDeatils";
import UpdateReport from "@/components/Staff-Reports/Reports/UpdateReport";
import DeleteReport from "@/components/Staff-Reports/Reports/DeleteReport";
import Error from "@/components/ui/Error";
import { Context } from "@/hooks/Context";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function Reports() {
  const { id } = useContext(Context);
  const [page, setPage] = useState(1);
  const limit = 10;
  const configQuery = GetAllDailyReports({ page, limit });
  const { data, isLoading, isError, refetch } = useQuery(configQuery);
  const pagination = data?.pagination;
  const { UserInfo, userType } = useContext(Context);
  if (isLoading) {
    return (
      <div>
        <LoadingScreen />
      </div>
    );
  }

  if (isError) {
    return <Error onRetry={refetch} showHomeButton />;
  }

  const allReports = data || [];
  const reports = id
    ? allReports.filter((report) => report?.user?.id === id)
    : allReports;

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            تقارير الموظفين
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            عرض جميع التقارير اليومية للموظف
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((report) => (
            <Card
              key={report.id}
              className="hover:shadow-lg transition-shadow duration-200"
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm sm:text-base">
                        {report?.user?.fullName || "لا يوجد اسم"}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {report?.user?.username || "لا يوجد اسم مستخدم"}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant={
                      report.tasks && report.tasks.length > 0
                        ? "default"
                        : "destructive"
                    }
                    className="text-xs"
                  >
                    {report.tasks && report.tasks.length > 0 ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 ml-1" /> مكتمل
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3 h-3 ml-1" /> لم يكمل
                      </>
                    )}
                  </Badge>
                </div>
                {/* معلومات القسم والتاريخ */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <Briefcase className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {report?.department?.name || "لا يوجد قسم"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">
                      {report.date
                        ? new Date(report.date).toLocaleString("en-US", {
                            year: "numeric",
                            month: "numeric",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "لا يوجد تاريخ"}
                    </span>
                  </div>
                </div>
                {/* عدد المهام */}
                <div className="bg-muted/50 rounded-lg p-2 mb-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-medium">
                      عدد المهام
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {report.tasks ? report.tasks.length : 0} مهمة
                    </Badge>
                  </div>
                </div>
                {/*   Details and models  */}
                <div className="flex justify-between items-center">
                  <ReportDeatils data={report} />

                  <div className="flex items-center gap-2">
                    {(userType === "Super Admin" || userType === "Admin") && (
                      <DeleteReport
                        className="w-4 h-4 text-blue-600 cursor-pointer mt-4"
                        data={report}
                        refetch={refetch}
                      />
                    )}

                    <UpdateReport
                      className="w-4 h-4 text-red-600 cursor-pointer mt-4"
                      data={report}
                      refetch={refetch}
                    />
                  </div>

                  {/* {userType === "Super Admin" ||
                    (UserInfo === "Hussein Abdulkareem" && (
                      <DropdownMenuItem asChild>
                        <Link
                          to={`/portfolio/${user.id}`}
                          className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md"
                        >
                          <PersonStanding className="ml-1 h-4 w-4" />
                          عرض الملف الشخصي
                        </Link>
                      </DropdownMenuItem>
                    ))} */}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/*   حالة عدم وجود تقارير */}
        {reports.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">لا توجد تقارير متاحة</p>
          </div>
        )}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  className={
                    page === 1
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
                    setPage((prev) => Math.min(prev + 1, pagination.totalPages))
                  }
                  className={
                    page === pagination.totalPages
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
