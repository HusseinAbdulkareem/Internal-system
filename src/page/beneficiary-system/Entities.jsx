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
import { Entitie } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "@/components/ui/LoadingScreen";
import AddEntities from "@/components/Beneficiary-System/table-entities/AddEntities";
import UpdateEntities from "@/components/Beneficiary-System/table-entities/UpdateEntities";
import DeleteEntities from "@/components/Beneficiary-System/table-entities/DeleteEntities";
import { useContext, useMemo, useState } from "react";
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

export default function Entities() {
  const { userType } = useContext(Context);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all entities at once
  const configQuery = Entitie(1, 10000);
  const { data, isLoading, isError, refetch } = useQuery(configQuery);

  // Client-side filtering and pagination
  const { entities, pagination } = useMemo(() => {
    const allEntities = data?.data || [];
    let filtered = allEntities;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter((entity) => {
        const searchLower = searchQuery.toLowerCase();
        return (
          entity.name?.toLowerCase().includes(searchLower) ||
          entity.ministry?.name?.toLowerCase().includes(searchLower) ||
          entity.phone?.toLowerCase().includes(searchLower) ||
          entity.email?.toLowerCase().includes(searchLower) ||
          entity.address?.toLowerCase().includes(searchLower)
        );
      });
    }

    // Calculate pagination
    const total = filtered.length;
    const totalPages = Math.ceil(total / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filtered.slice(startIndex, endIndex);

    return {
      entities: paginatedData,
      pagination: {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages,
      },
    };
  }, [data?.data, searchQuery, currentPage, pageSize]);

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
      {/* Filter and Add */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="ابحث باسم الجهة أو الرقم..."
            className="pr-10 h-11"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="w-full sm:w-auto">
          <AddEntities refetch={refetch} />
        </div>
      </div>

      {/* table */}
      <div className="rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[80px]">
                  التسلسل
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[220px]">
                  اسم الجهة
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  الوزارة
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  رقم الهاتف
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  البريد الإلكتروني
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  العنوان
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entities.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="text-center py-8 text-muted-foreground"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                entities.map((entity, index) => (
                  <TableRow key={entity._id}>
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {(currentPage - 1) * pageSize + index + 1}
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="font-medium text-base">
                        {entity.name || "غير متوفر"}
                      </p>
                    </TableCell>

                    <TableCell className="text-center">
                      {entity.ministry?.name || "غير متوفر"}
                    </TableCell>

                    <TableCell className="text-center">
                      {entity.phone || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center">
                      {entity.email || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center">
                      {entity.address || "غير متوفر"}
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
                            <UpdateEntities data={entity} refetch={refetch} />
                          </DropdownMenuItem>

                          {userType !== "Employee" && (
                            <>
                              <DropdownMenuItem
                                asChild
                                className="text-destructive focus:text-destructive"
                              >
                                <DeleteEntities
                                  data={entity}
                                  refetch={refetch}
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
