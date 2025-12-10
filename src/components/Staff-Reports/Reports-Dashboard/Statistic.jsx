import { GetAllStatistic } from "@/api/route";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Users, XCircle } from "lucide-react";
import React from "react";

function Statistic() {
  const configQuery = GetAllStatistic();
  const { data } = useQuery(configQuery);
  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-4">
      {/* إجمالي الموظفين */}
      <Card>
        <CardContent className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-muted-foreground text-xs sm:text-sm font-medium">
                إجمالي الموظفين
              </p>
              <p className="text-foreground text-3xl sm:text-4xl font-bold mt-1 sm:mt-2">
                {data?.statisticsUsers}
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                موظف
              </p>
            </div>
            <div className="bg-primary/10 p-3 sm:p-4 rounded-full">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {/* أكمل التقارير */}
        <Card>
          <CardContent className="p-4 sm:p-5">
            <div className="text-center">
              <div className="bg-primary/10 p-2 sm:p-3 rounded-full w-fit mx-auto">
                <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
                {data?.dailyReports?.sentToday}
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                أكمل التقارير
              </p>
            </div>
          </CardContent>
        </Card>

        {/* لم يكمل التقارير */}
        <Card>
          <CardContent className="p-4 sm:p-5">
            <div className="text-center">
              <div className="bg-destructive/10 p-2 sm:p-3 rounded-full w-fit mx-auto">
                <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-destructive" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
                {data?.dailyReports?.unsentToday}
              </p>
              <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                لم يكمل التقارير
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default Statistic;
