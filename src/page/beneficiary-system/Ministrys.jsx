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
import { useState, useMemo, useContext } from "react";
import Error from "@/components/ui/Error";
import { Context } from "@/hooks/Context";

export default function Miinistrys() {
  const [searchQuery, setSearchQuery] = useState("");
  const configQuery = Min();
  const { data, isLoading, isError, refetch } = useQuery(configQuery);
  const { userType } = useContext(Context);
  const filteredData = useMemo(() => {
    if (!data) return [];
    if (!searchQuery.trim()) return data;

    return data.filter((ministry) =>
      ministry.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [data, searchQuery]);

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
          <Input
            placeholder="ابحث باسم الوزارة..."
            className="pr-10 h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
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
              {filteredData.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={11}
                    className="text-center py-8 text-muted-foreground"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((ministry, index) => (
                  <TableRow key={ministry.id}>
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {index + 1}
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
    </div>
  );
}
