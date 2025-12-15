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
import { useContext } from "react";
import { Context } from "@/hooks/Context";

export default function Users() {
  const configQuery = GetAllUsers();
  const { userType, UserInfo } = useContext(Context);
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
  return (
    <div className="w-full space-y-6 p-6">
      {/* البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="ابحث باسم المستخدم..." className="pr-10 h-11" />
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

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  رقم الهاتف
                </TableHead>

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
              {data.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={14}
                    className="text-center py-8 text-muted-foreground"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                data.map((user, index) => (
                  <TableRow key={user.id || user._id}>
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {index + 1}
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

                    <TableCell className="text-center">
                      <span className="font-medium">{user.phone || "-"}</span>
                    </TableCell>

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

                          {userType === "Super Admin" ||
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
                            ))}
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
    </div>
  );
}
