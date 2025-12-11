import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

import { HandleRoutes } from "../../routes/index";
import { Link, useLocation } from "react-router-dom";
import { Context } from "@/hooks/Context";
import { Button } from "../ui/button";

export function AppSidebar({ ...props }) {
  const location = useLocation();
  const { removeToken } = React.useContext(Context);
  const allRoutes = HandleRoutes();
  // فلتر الصفحات اللي عندها name (routes أو headers)
  const sidebarItems = allRoutes.filter(
    (route) => route.name && (route.path || route.type === "header")
  );

  const handleLogout = () => {
    removeToken();
    window.location.href = "/login";
  };

  return (
    <Sidebar {...props} dir="rtl" className="border-r">
      {/* العنوان */}
      <SidebarHeader className="border-b p-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <img src="WhatsApp Image 2025-11-19 at 14.04.54.jpeg" alt="title" />
          </div>
          <div className="flex flex-col">
            <h2 className="text-base font-bold">نظام الإدارة</h2>
            <p className="text-xs text-muted-foreground">لوحة التحكم</p>
          </div>
        </div>
      </SidebarHeader>

      {/* المحتوى */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 py-2 font-medium mr-2  underline">
            القائمة الرئيسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item, index) => {
                // إذا كان header
                if (item.type === "header") {
                  return (
                    <div
                      key={index}
                      className="px-2 py-2 font-medium mr-  underline"
                    >
                      <h3 className="text-[12px]  text-muted-foreground">
                        {item.name}
                      </h3>
                    </div>
                  );
                }

                // إذا كان route عادي
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton asChild isActive={isActive} className="py-5">
                      <Link to={item.path} className="flex items-center gap-3 ">
                        <Icon className="h-4 w-4 " />
                        <span className="font-medium">{item.name}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* معلومات المستخدم وتسجيل الخروج */}
      <SidebarFooter className="border-t p-4">
        <Button onClick={handleLogout} className="w-full">
          تسجيل الخروج
        </Button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
