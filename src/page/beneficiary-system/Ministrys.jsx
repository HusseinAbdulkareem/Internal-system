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
import { MoreHorizontal, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import UpdateMinistrys from "@/components/Beneficiary-System/table-ministrys/UpdateMinistrys";
import AddMinistrys from "@/components/Beneficiary-System/table-ministrys/AddMinistrys";
import DeleteMinistrys from "@/components/Beneficiary-System/table-ministrys/DeleteMinistrys";
import { Min } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { useState, useContext } from "react";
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

export default function Miinistrys() {
  const { userType } = useContext(Context);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);

  const configQuery = Min(currentPage, pageSize);
  const { data, isLoading, isError, refetch } = useQuery(configQuery);

  const ministries = data?.data || [];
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
  return (
    <div className="w-full space-y-6 p-6">
      {/*  Filter and Add */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="ابحث باسم الوزارة..." className="pr-10 h-11" />
        </div>

        <div className="w-full sm:w-auto">
          <AddMinistrys refetch={refetch} />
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
                  اسم الوزارة
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  البريد الإلكتروني
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  رقم الهاتف
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  العنوان
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ministries.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={11}
                    className="text-center py-8 text-muted-foreground"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                ministries.map((ministry, index) => (
                  <TableRow key={ministry.id}>
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {(currentPage - 1) * pageSize + index + 1}
                    </TableCell>
                    <TableCell className="text-center">
                      {ministry.name || "غير متوفر"}
                    </TableCell>

                    <TableCell className="text-center">
                      {ministry.email || "غير متوفر"}
                    </TableCell>

                    <TableCell className="text-center ">
                      {ministry.phone || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center">
                      {ministry.address || "غير متوفر"}
                    </TableCell>

                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-9 w-9"
                          >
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
                            <UpdateMinistrys
                              data={ministry}
                              refetch={refetch}
                            />
                          </DropdownMenuItem>
                          {userType !== "Employee" && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                asChild
                                className="text-destructive focus:text-destructive"
                              >
                                <DeleteMinistrys
                                  refetch={refetch}
                                  data={ministry}
                                />
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            عرض {(currentPage - 1) * pageSize + 1} إلى{" "}
            {Math.min(currentPage * pageSize, pagination.total)} من{" "}
            {pagination.total} نتيجة
          </div>

          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  className={
                    currentPage === 1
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
                  (pageNumber >= currentPage - 1 &&
                    pageNumber <= currentPage + 1)
                ) {
                  return (
                    <PaginationItem key={pageNumber}>
                      <PaginationLink
                        onClick={() => setCurrentPage(pageNumber)}
                        isActive={currentPage === pageNumber}
                        className={
                          currentPage === pageNumber
                            ? "cursor-pointer m-2 rounded-full bg-green-900 text-white hover:bg-green-800"
                            : "cursor-pointer m-2 rounded-full hover:bg-green-100"
                        }
                      >
                        {pageNumber}
                      </PaginationLink>
                    </PaginationItem>
                  );
                } else if (
                  pageNumber === currentPage - 2 ||
                  pageNumber === currentPage + 2
                ) {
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
                    setCurrentPage((prev) =>
                      Math.min(prev + 1, pagination.totalPages)
                    )
                  }
                  className={
                    currentPage === pagination.totalPages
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
