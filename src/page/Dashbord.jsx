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
import AddDashboard from "@/components/table-dashboard/AddDashboard";
import UpdateDashboard from "@/components/table-dashboard/UpdateDashboard";
import DeleteDashboard from "@/components/table-dashboard/DeleteDashboard";

const orders = [
  {
    id: "ORD-001",
    name: "شركة التقنية الحديثة",
    phone: "000000000 ",
    email: "info@techmodern.com",
    ministry: "وزارة التعليم",
    entity: "الجهة الأولى",
  },
];

export default function Dashboard() {
  return (
    <div className="w-full space-y-6 p-6">
      {/*  البحث والفلترة */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="ابحث باسم العميل..." className="pr-10 h-11" />
        </div>

        <AddDashboard />
      </div>

      {/* الجدول */}
      <div className="rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  التسلسل
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[180px]">
                  الاسم
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[250px]">
                  رقم الهانف
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[100px]">
                  البريد الإلكتروني
                </TableHead>
                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px]">
                  الوزارة
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[130px]">
                  الجهة
                </TableHead>

                <TableHead className="text-center font-bold text-base whitespace-nowrap w-[120px]">
                  الإجراءات
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="text-center py-8 text-muted-foreground"
                  >
                    لا توجد نتائج
                  </TableCell>
                </TableRow>
              ) : (
                orders.map((order) => (
                  <TableRow key={order.id} className="">
                    <TableCell className="text-center font-mono font-semibold text-primary">
                      {order.id}
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="font-medium text-base">{order.name}</p>
                    </TableCell>
                    <TableCell className="text-center">
                      <p className="font-medium">{order.phone}</p>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center justify-center rounded-full text-primary px-3 py-1.5 text-sm font-bold min-w-[40px]">
                        {order.email}
                      </span>
                    </TableCell>

                    <TableCell className="text-center">
                      {order.ministry}
                    </TableCell>
                    <TableCell className="text-center">
                      {order.entity}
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
                          {/* <DropdownMenuItem>
                            <Eye className="ml-2 h-4 w-4" />
                            عرض التفاصيل
                          </DropdownMenuItem> */}
                          <DropdownMenuItem asChild>
                            <UpdateDashboard />
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            asChild
                          >
                            <DeleteDashboard />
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
