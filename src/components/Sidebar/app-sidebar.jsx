import * as React from "react";
import { LogOut, LayoutDashboard, ShoppingCart, Building2 } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

export function AppSidebar({ ...props }) {
  return (
    <Sidebar {...props} dir="rtl" className="border-r">
      {/* العنوان */}
      <SidebarHeader className="border-b p-4">
        <h2 className="text-lg font-bold">القائمة الرئيسية</h2>
      </SidebarHeader>

      {/* المحتوى */}
      <SidebarContent>
        <SidebarGroup className="mt-4 ">
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuSubItem>
                  <SidebarMenuSubButton asChild>
                    <Link to="/" className="flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4" />
                      الجهات المستفيدة
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>

                <SidebarMenuSubItem>
                  <SidebarMenuSubButton asChild>
                    <Link to="/ministrys" className="flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4" />
                      الوزارات
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>

                <SidebarMenuSubItem>
                  <SidebarMenuSubButton asChild>
                    <Link to="/users" className="flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      إدارة السمتخدمين
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* زر تسجيل الخروج */}
      <SidebarFooter className="border-t p-4">
        <button className="flex items-center justify-center gap-2 w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2.5 font-medium">
          <LogOut className="h-4 w-4" />
          <span>تسجيل الخروج</span>
        </button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
