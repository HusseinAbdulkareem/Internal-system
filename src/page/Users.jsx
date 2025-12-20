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
import { MoreHorizontal, PersonStanding, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AddUsers from "@/components/Beneficiary-System/table-users/AddUsers";
import UpdataUsers from "@/components/Beneficiary-System/table-users/UpdataUsers";
import DeleteUsers from "@/components/Beneficiary-System/table-users/DeleteUsers";
import { GetAllUsers } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import { Link } from "react-router-dom";
import Error from "@/components/ui/Error";
import { useContext, useState } from "react";
import { Context } from "@/hooks/Context";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function Users() {
  const { userType, UserInfo } = useContext(Context);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  // const [searchQuery, setSearchQuery] = useState("");

  const configQuery = GetAllUsers(currentPage, pageSize);
  const { data, isLoading, isError, refetch } = useQuery(configQuery);

  const users = data?.data || [];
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
      {/* البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="ابحث باسم المستخدم..."
            className="pr-10 h-11"
            // value={searchQuery}
            // onChange={(e) => {
            //   setSearchQuery(e.target.value);
            //   setCurrentPage(1);
            // }}
          />
        </div>
        <div className="w-full sm:w-auto">
          <AddUsers refetch={refetch} />
        </div>
      </div>

      {/* الجدول */}
      <div className="rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[40px]">
                  #
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  اسم المستخدم
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  الاسم الكامل
                </TableHead>

                {/* <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  رقم الهاتف
                </TableHead> */}

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[100px]">
                  الدور
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  الأقسام
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={14}
                    className="text-center py-8 text-muted-foreground"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user, index) => (
                  <TableRow key={user.id || user._id}>
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {(currentPage - 1) * pageSize + index + 1}
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-medium text-base">
                        {user.username}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="font-medium text-base">
                        {user.fullName || "-"}
                      </span>
                    </TableCell>
                    {/*                     
                    <TableCell className="text-center">
                      <span className="font-medium">{user.phone || "-"}</span>
                    </TableCell> */}

                    <TableCell className="text-center">
                      <span className="font-medium">
                        {user.userRoles && user.userRoles.length > 0
                          ? user.userRoles.map((r) => r.role?.name).join(", ")
                          : user.role || "-"}
                      </span>
                    </TableCell>

                    <TableCell className="text-center">
                      {user.userDepartments && user.userDepartments.length > 0
                        ? user.userDepartments.map(
                            (dep) => dep.department?.name
                          )
                        : "-"}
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
                          {(userType === "Super Admin" ||
                            userType === "Admin") && (
                            <DropdownMenuItem asChild>
                              <Link
                                to={`/portfolio/${user.id}`}
                                className="flex items-center w-full px-2 py-1 gap-2 text-sm hover:bg-secondary/50 rounded-md"
                              >
                                <PersonStanding className="ml-1 h-4 w-4" />
                                عرض الملف الشخصي
                              </Link>
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem asChild>
                            <UpdataUsers data={user} refetch={refetch} />
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            asChild
                            className="text-destructive focus:text-destructive"
                          >
                            <DeleteUsers data={user} refetch={refetch} />
                          </DropdownMenuItem>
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
