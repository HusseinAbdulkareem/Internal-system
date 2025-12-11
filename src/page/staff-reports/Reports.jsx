import { useContext, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  XCircle,
  Calendar,
  User,
  Briefcase,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GetAllDailyReports } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import ReportDeatils from "@/components/Staff-Reports/Reports/ReportDeatils";
import UpdateReport from "@/components/Staff-Reports/Reports/UpdateReport";
import DeleteReport from "@/components/Staff-Reports/Reports/DeleteReport";
import Error from "@/components/ui/Error";
import { Context } from "@/hooks/Context";

export default function Reports() {
  const { id } = useContext(Context);
  const [page, setPage] = useState(1);
  const limit = 10;
  const configQuery = GetAllDailyReports({ page, limit });
  const { data, isLoading, isError, refetch } = useQuery(configQuery);
  const pagination = data?.pagination;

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
            عرض جميع التقارير اليومية للموظفين
          </p>
        </div>

        {/* fillter  */}
        <Card className="mb-6">
          <CardContent className="p-3 sm:p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <Input
                  placeholder="ابحث عن موظف بالاسم..."
                  className="pr-10 h-10 sm:h-11 text-sm sm:text-base"
                />
              </div>

              <Select>
                <SelectTrigger className="h-10 sm:h-11 text-xs sm:text-sm">
                  <Filter className="h-3 w-3 sm:h-4 sm:w-4 ml-2" />
                  <SelectValue placeholder="فلتر حسب القسم" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الأقسام</SelectItem>
                  <SelectItem value="it">قسم البرمجيات</SelectItem>
                  <SelectItem value="hr">الموارد البشرية</SelectItem>
                  <SelectItem value="sales">المبيعات</SelectItem>
                  <SelectItem value="marketing">التسويق</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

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
                        {report?.user?.username || ""}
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
                        <XCircle className="w-3 h-3 ml-1" /> غير مكتمل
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
                    <DeleteReport
                      className="w-4 h-4 text-blue-600 cursor-pointer mt-4"
                      data={report}
                      refetch={refetch}
                    />
                    <UpdateReport
                      className="w-4 h-4 text-red-600 cursor-pointer mt-4"
                      data={report}
                      refetch={refetch}
                    />
                  </div>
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

      {pagination && (
        <div className="flex items-center justify-center gap-6 py-6 rounded-b-xl border-t">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center gap-2 px-4 py-2"
          >
            <ChevronRight className="w-4 h-4" />
            <span>السابق</span>
          </Button>
          <span className="text-base font-semibold px-4 py-2 rounded shadow">
            صفحة {pagination.page} من {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= pagination.totalPages}
            onClick={() =>
              setPage((p) => Math.min(pagination.totalPages, p + 1))
            }
            className="flex items-center gap-2 px-4 py-2"
          >
            <span>التالي</span>
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
