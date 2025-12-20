import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronLeft,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Statistic from "@/components/Staff-Reports/Reports-Dashboard/Statistic";
import { GetAllDailyReports } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Error from "@/components/ui/Error";
import DeleteReport from "@/components/Staff-Reports/Reports/DeleteReport";

export default function ReportsDashboard() {
  const [expandedId, setExpandedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const configQuery = GetAllDailyReports();
  const { data, isLoading, isError, refetch } = useQuery(configQuery);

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

  const employees = data || [];

  const filteredEmployees = employees.filter((employee) => {
    const fullName = employee?.user?.fullName || "";
    return fullName.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="w-full max-w-7xl mx-auto px-3 py-4 sm:px-4 sm:py-6 space-y-4 sm:space-y-6">
        <div className="text-center sm:text-right">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
            لوحة التحكم
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">
            متابعة تقارير الموظفين
          </p>
        </div>

        {/* Statistics  */}
        <Statistic />

        {/* Filter and Add */}
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                placeholder="ابحث عن موظف..."
                className="pr-10 h-10 sm:h-11 text-sm sm:text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/*  last array  */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              قائمة الموظفين
            </h2>
            <Badge variant="secondary" className="text-sm">
              {filteredEmployees.length} موظف
            </Badge>
          </div>

          <div className="space-y-2 sm:space-y-3">
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((employee) => (
                <Card
                  key={employee.id}
                  className="hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  <CardContent className="p-3 sm:p-4">
                    <div
                      className="flex items-start justify-between gap-3 cursor-pointer"
                      onClick={() =>
                        setExpandedId(
                          expandedId === employee.id ? null : employee.id
                        )
                      }
                    >
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-sm sm:text-base text-foreground mb-1 truncate">
                          {employee?.user?.fullName || "لا يوجد اسم الموظف"}
                        </h3>
                        <p className="text-sm sm:text-sm text-muted-foreground mb-2">
                          {employee?.department?.name || "لا يوجد قسم"}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant={
                              employee.tasks && employee.tasks.length > 0
                                ? "default"
                                : "destructive"
                            }
                            className="text-sm"
                          >
                            {employee.tasks && employee.tasks.length > 0 ? (
                              <>
                                <CheckCircle2 className="w-3 h-3 ml-1" /> مكتمل
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3 h-3 ml-1" /> لم يكمل
                              </>
                            )}
                          </Badge>

                          {/* <Badge variant="outline" className="text-sm">
                            تاريخ الإكمال:{" "}
                            {employee.date
                              ? new Date(employee.date).toLocaleDateString(
                                  "ar-IQ"
                                )
                              : "لم يكتمل بعد"}
                          </Badge> */}

                          <Badge variant="outline" className="text-sm">
                            تاريخ الإكمال:{" "}
                            {employee.date
                              ? new Date(employee.date).toLocaleString(
                                  "ar-IQ",
                                  {
                                    year: "numeric",
                                    month: "2-digit",
                                    day: "2-digit",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )
                              : "لم يكتمل بعد"}
                          </Badge>
                          {/* 
                          <div className="flex items-center gap-2">
                            <DeleteReport
                              className="w-4 h-4 text-blue-600 cursor-pointer mt-4"
                              refetch={refetch}
                            />
                          </div> */}
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="shrink-0 h-8 w-8 sm:h-9 sm:w-9 p-0"
                      >
                        {expandedId === employee.id ? (
                          <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" />
                        ) : (
                          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                        )}
                      </Button>
                    </div>

                    {/* Tasks  */}
                    {expandedId === employee.id && (
                      <div className="mt-3 pt-3 border-t border-border">
                        <h4 className="text-sm sm:text-sm font-semibold text-foreground mb-2">
                          المهام:
                        </h4>
                        <div className="space-y-2">
                          {employee.tasks.map((task, index) => (
                            <div
                              key={task.id}
                              className="bg-muted/50 p-2 rounded-md"
                            >
                              <p className="text-sm sm:text-sm font-medium text-foreground">
                                {index + 1}.{" "}
                                {task.taskName || "اسم المهمة غير متوفر"}
                              </p>
                              <p className="text-sm text-muted-foreground mt-1">
                                الوصف : {task.description || "لا يوجد وصف"}
                              </p>
                              <p className="text-sm text-muted-foreground mt-1">
                                الوقت: {task.startTime || "غير محدد"} -{" "}
                                {task.endTime || "غير محدد"}
                              </p>
                              {task.suggestions ? (
                                <p className="text-sm text-muted-foreground mt-1">
                                  اقتراحات:{" "}
                                  {task.suggestions || "لا توجد اقتراحات"}
                                </p>
                              ) : (
                                <p className="text-sm text-muted-foreground mt-1">
                                  اقتراحات: لا توجد اقتراحات
                                </p>
                              )}

                              {expandedId === employee.id ? (
                                <p className="text-sm text-muted-foreground mt-1">
                                  الشكاوي:{" "}
                                  {employee.complaints || "لا توجد ملاحظات"}
                                </p>
                              ) : (
                                (<p className="text-sm text-muted-foreground mt-1">
                                  الشكاوي: لا توجد شكاوي
                                </p>)()
                              )}

                              {task.notes ? (
                                <p className="text-sm text-muted-foreground mt-1">
                                  ملاحظات: {task.notes || "لا توجد ملاحظات"}
                                </p>
                              ) : (
                                <p className="text-sm text-muted-foreground mt-1">
                                  ملاحظات: لا توجد ملاحظات
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* No Report Message */}
                    {expandedId === employee.id &&
                      (!employee.tasks || employee.tasks.length === 0) && (
                        <div className="mt-3 pt-3 border-t border-border">
                          <p className="text-sm sm:text-sm text-muted-foreground text-center italic">
                            لم يتم رفع التقرير بعد
                          </p>
                        </div>
                      )}
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">
                    لا توجد نتائج للبحث عن "{searchQuery}"
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
