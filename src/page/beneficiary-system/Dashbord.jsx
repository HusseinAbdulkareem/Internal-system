import React, { useContext } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Button } from "../../components/ui/button";
import { MoreHorizontal } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import AddDashboard from "../../components/Beneficiary-System/table-dashboard/AddDashboard";
import UpdateDashboard from "../../components/Beneficiary-System/table-dashboard/UpdateDashboard";
import DeleteDashboard from "../../components/Beneficiary-System/table-dashboard/DeleteDashboard";
import Export from "../../components/Beneficiary-System/table-dashboard/Export";
import { Contacts, Min, Entitie } from "@/api/route";
import { useQuery } from "@tanstack/react-query";
import LoadingScreen from "../../components/ui/LoadingScreen";
import Notes from "../../components/Beneficiary-System/table-dashboard/Notes";
import FilterComponent from "@/components/Beneficiary-System/table-dashboard/FilterComponent";
import { useDashboardFilters } from "@/hooks/useDashboardFilters";
import Error from "@/components/ui/Error";
import { Context } from "@/hooks/Context";

export default function Dashboard() {
  const configQuery = Contacts(1, 10000);
  const { data, isLoading, isError, refetch } = useQuery(configQuery);
  const allContacts = data?.data || [];
  const { userType } = useContext(Context);
  const { data: entitiesData } = useQuery(Entitie(1, 1000));
  const entities = entitiesData?.data || [];
  const { data: ministriesData } = useQuery(Min(1, 1000));
  const ministries = ministriesData?.data || [];
  const limit = 10;

  const {
    page,
    setPage,
    search,
    setSearch,
    ministryId,
    setMinistryId,
    entityId,
    setEntityId,
    currentContacts,
    pagination,
    handleClearFilters,
  } = useDashboardFilters(allContacts, limit);

  if (isLoading) {
    return (
      <div className="w-full p-6">
        <LoadingScreen />
      </div>
    );
  }

  if (isError) {
    return <Error onRetry={refetch} showHomeButton />;
  }
  return (
    <div className="w-full space-y-6 p-6">
      {/* Filter and Add and Export */}
      <div className="flex flex-col sm:flex-row gap-4 items-start justify-between">
        <div className="w-full">
          <FilterComponent
            search={search}
            setSearch={setSearch}
            ministryId={ministryId}
            setMinistryId={setMinistryId}
            entityId={entityId}
            setEntityId={setEntityId}
            ministries={ministries}
            entities={entities}
            onClearFilters={handleClearFilters}
          />
          <div className="mt-4">
            <Export
              data={allContacts || []}
              disabled={!allContacts || allContacts.length === 0}
              refetch={refetch}
            />
          </div>
        </div>
        <div className="flex-shrink-0">
          <AddDashboard
            refetch={refetch}
            ministries={ministries}
            entities={entities}
          />
        </div>
      </div>

      {/* table */}
      <div className="rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  التسلسل
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  اسم الشخص
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  اسم الوزارة
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px]">
                  رقم الهاتف
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[100px]">
                  البريد الإلكتروني
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px]">
                  التشكيل
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px]">
                  القسم
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px]">
                  الشركة
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px]">
                  الموظف
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!currentContacts || currentContacts.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center py-8 text-muted-foreground text-sm font-medium"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                currentContacts.map((contact, index) => (
                  <TableRow key={contact._id}>
                    <TableCell className="text-center text-sm font-medium text-primary">
                      {(page - 1) * limit + index + 1}
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium">
                      {contact.responsiblePerson || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium">
                      {contact.ministry?.name || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium whitespace-nowrap w-[250px]">
                      <div className="flex flex-col items-center gap-0">
                        <span className="px-2 py-1 text-sm text-center break-all max-w-full overflow-hidden text-ellipsis font-medium">
                          {contact.phone1
                            ? contact.phone1.replace(/\+$/, "")
                            : "غير متوفر"}
                        </span>
                        <span className="px-2 py-1 text-sm text-center break-all max-w-full overflow-hidden text-ellipsis font-medium">
                          {contact.phone2
                            ? contact.phone2.replace(/\+$/, "")
                            : "غير متوفر"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center w-[300px] break-all text-sm font-medium">
                      <span className="inline-flex items-center justify-center rounded-full text-primary px-3 py-1.5 text-sm font-medium break-all max-w-full overflow-hidden text-ellipsis">
                        {contact.email || "غير متوفر"}
                      </span>
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium">
                      {contact.entity?.name || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium">
                      {contact.departmentName || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium">
                      {contact.companyName || "غير متوفر"}
                    </TableCell>
                    <TableCell className="text-center text-sm font-medium">
                      {contact?.user?.fullName || "غير متوفر"}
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
                            <Notes data={contact} />
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <UpdateDashboard data={contact} refetch={refetch} />
                          </DropdownMenuItem>
                          {userType !== "Employee" && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                asChild
                              >
                                <DeleteDashboard
                                  refetch={refetch}
                                  data={contact}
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

        {/* pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center  gap-12 justify-between px-6 py-4 border-t">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    className={
                      page === 1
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
                    (pageNumber >= page - 1 && pageNumber <= page + 1)
                  ) {
                    return (
                      <PaginationItem key={pageNumber}>
                        <PaginationLink
                          onClick={() => setPage(pageNumber)}
                          isActive={page === pageNumber}
                          className={
                            page === pageNumber
                              ? "cursor-pointer m-2 rounded-full bg-green-900 text-white hover:bg-green-800"
                              : "cursor-pointer m-2 rounded-full hover:bg-green-100"
                          }
                        >
                          {pageNumber}
                        </PaginationLink>
                      </PaginationItem>
                    );
                  } else if (
                    pageNumber === page - 2 ||
                    pageNumber === page + 2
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
                      setPage((prev) =>
                        Math.min(prev + 1, pagination.totalPages)
                      )
                    }
                    className={
                      page === pagination.totalPages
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
    </div>
  );
}
