import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, Pencil, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Departments } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import AddReportsSections from "@/components/Staff-Reports/Reports-Sections/AddReportsSections";
import DeleteReportsSections from "@/components/Staff-Reports/Reports-Sections/DeleteReportsSections";
import UpdateReportsSections from "@/components/Staff-Reports/Reports-Sections/UpdateReportsSections";
import Error from "@/components/ui/Error";

export default function ReportsSections() {
  const configQuery = Departments();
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
  const DepartmentsList = data || [];

  return (
    <div className="w-full space-y-6 p-6">
      {/*  fillter and Add Sections */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="ابحث باسم الوزارة..." className="pr-10 h-11" />
        </div>

        <div className="w-full sm:w-auto">
          <AddReportsSections refetch={refetch} />
        </div>
      </div>

      {/* table */}
      <div className="rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[40px]">
                  #
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  اسم القسم
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  الوصف
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {DepartmentsList.map((department, index) => (
                <TableRow key={department.id}>
                  <TableCell className="text-center font-mono font-semibold text-primary">
                    {index + 1}
                  </TableCell>
                  <TableCell className="text-center">
                    {department.name}
                  </TableCell>
                  <TableCell className="text-center">
                    {department.description}
                  </TableCell>
                  <TableCell className="text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-9 w-9">
                          <MoreHorizontal className="h-5 w-5" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        align="end"
                        className="w-48 ml-6 mt-1"
                      >
                        <DropdownMenuLabel>الإجراءات</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <UpdateReportsSections
                            data={department}
                            refetch={refetch}
                          />
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          asChild
                          className="text-destructive focus:text-destructive"
                        >
                          <DeleteReportsSections
                            data={department}
                            refetch={refetch}
                          />
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
