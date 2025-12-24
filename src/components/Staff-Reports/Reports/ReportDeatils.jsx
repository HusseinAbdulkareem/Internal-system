import React, { useState } from "react";
import {
  Clock,
  ClipboardList,
  MessageSquare,
  AlertCircle,
  Eye,
  User,
  Building,
  Calendar,
  Briefcase,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function ReportDeatils({ data }) {
  const [open, setOpen] = useState(false);

  const formatTime = (time) => {
    if (!time) return "";
    return time;
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Eye className="w-4 h-4" />
          عرض التفاصيل
        </Button>
      </DialogTrigger>
      <DialogContent
        className="max-w-4xl max-h-[85vh] overflow-y-auto "
        dir="rtl"
      >
        <DialogHeader className="border-b pb-3 mt-4">
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <ClipboardList className="w-5 h-5" />
            تفاصيل التقرير اليومي
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* معلومات أساسية */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-sm">الموظف</h3>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium">{data?.user?.fullName}</p>
                  <p className="text-xs text-muted-foreground">
                    @{data?.user?.username}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-sm">القسم</h3>
                </div>
                <p className="text-sm font-medium">{data?.department?.name}</p>
              </CardContent>
            </Card>
          </div>

          {/* قسم المهام */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-primary" />
              <h3 className="text-base font-semibold">المهام</h3>
              <Badge variant="secondary" className="mr-auto">
                {data?.tasks?.length || 0} مهمة
              </Badge>
            </div>

            {data?.tasks && data.tasks.length > 0 ? (
              <div className="space-y-3">
                {data.tasks.map((task, index) => (
                  <Card
                    key={task.id}
                    className="border-r-4 border-r-primary/50"
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-foreground">
                          {index + 1}. {task.taskName}
                        </h4>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {task.description || "لا يوجد وصف للمهمة"}
                      </p>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 px-3 py-2 rounded-md w-fit">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="font-medium">
                          {formatTime(task.startTime)} -{" "}
                          {formatTime(task.endTime)}
                        </span>
                      </div>

                      {task.notes && (
                        <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-md p-3">
                          <p className="text-xs text-blue-900 dark:text-blue-100">
                            <span className="font-semibold">ملاحظات: </span>
                            {task.notes}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="border-dashed">
                <CardContent className="p-8">
                  <p className="text-sm text-center text-muted-foreground italic">
                    لا توجد مهام مسجلة
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* قسم الاقتراحات */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              <h3 className="text-base font-semibold">الاقتراحات</h3>
            </div>
            <Card className="border-r-4 border-r-blue-500/50">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {data?.suggestions && data.suggestions !== "None"
                    ? data.suggestions
                    : "لا توجد اقتراحات مسجلة"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* قسم الشكاوي */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-destructive" />
              <h3 className="text-base font-semibold">الشكاوي</h3>
            </div>
            <Card className="border-r-4 border-r-destructive/50">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {data?.complaints && data.complaints !== "None"
                    ? data.complaints
                    : "لا توجد شكاوي مسجلة"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* قسم المعوقات */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-orange-500" />
              <h3 className="text-base font-semibold">المعوقات</h3>
            </div>
            <Card className="border-r-4 border-r-orange-500/50">
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {data?.obstacles && data.obstacles !== "None"
                    ? data.obstacles
                    : "لا توجد معوقات مسجلة"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ReportDeatils;
