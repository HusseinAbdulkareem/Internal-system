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
  SidebarSeparator,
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
    (route) => route.name && (route.path || route.type === "header"),
  );

  const handleLogout = () => {
    removeToken();
    window.location.href = "/login";
  };

  return (
    <Sidebar
      {...props}
      dir="rtl"
      className="border-r min-h-screen"
      style={{
        background:
          "linear-gradient(to bottom, hsl(var(--sidebar-background)), hsl(var(--background)))",
        color: "hsl(var(--sidebar-foreground))",
      }}
    >
      {/* العنوان */}
      <SidebarHeader
        className="border-b p-2"
        style={{ background: "hsla(var(--card),0.8)" }}
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-full shadow-md border-2 border-white overflow-hidden"
            style={{
              background:
                "linear-gradient(to bottom right, hsl(var(--primary)), hsl(var(--primary)/.7))",
            }}
          >
            <img
              src="WhatsApp Image 2025-11-19 at 14.04.54.jpeg"
              alt="title"
              className="h-12 w-12 object-cover rounded-full"
            />
          </div>
          <div className="flex flex-col">
            <h2
              className="text-base font-extrabold tracking-wide mb-1"
              style={{ color: "hsl(var(--foreground))" }}
            >
              وزارة الصناعة والمعادن
            </h2>
            <p
              className="text-xs font-medium opacity-80"
              style={{ color: "hsl(var(--muted-foreground))" }}
            >
              نظام إدارة الشركات التابعة
            </p>
          </div>
        </div>
      </SidebarHeader>

      {/* المحتوى */}
      <SidebarContent className="py-6">
        <SidebarGroup>
          <SidebarGroupLabel
            className="px-6 py-2 font-bold text-[15px] mb-3 tracking-wide text-primary/90"
            style={{ color: "hsl(var(--sidebar-foreground))" }}
          >
            القائمة الرئيسية
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sidebarItems.map((item, index) => {
                // إذا كان header
                if (item.type === "header") {
                  return (
                    <React.Fragment key={index}>
                      <div
                        className="px-6 py-2 font-semibold uppercase tracking-widest text-[12px] mt-4 mb-2 opacity-80"
                        style={{ color: "hsl(var(--muted-foreground))" }}
                      >
                        {item.name}
                      </div>
                      <SidebarSeparator className="my-2" />
                    </React.Fragment>
                  );
                }

                // إذا كان route عادي
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`py-3 px-5 rounded-lg transition-all duration-150 flex items-center gap-4 text-[15px] ${isActive ? "font-bold shadow-lg ring-2 ring-primary/20" : "hover:opacity-90"}`}
                      style={
                        isActive
                          ? {
                              background: "hsl(var(--sidebar-accent))",
                              color: "hsl(var(--sidebar-primary))",
                              boxShadow: "0 2px 12px 0 rgba(0,0,0,0.08)",
                            }
                          : {
                              background: "transparent",
                              color: "hsl(var(--sidebar-foreground))",
                            }
                      }
                    >
                      <Link
                        to={item.path}
                        className="flex items-center gap-4 w-full"
                      >
                        <Icon
                          className="h-6 w-6"
                          style={{
                            color: isActive
                              ? "hsl(var(--primary))"
                              : "hsl(var(--muted-foreground))",
                          }}
                        />
                        <span className="truncate">{item.name}</span>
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
      <SidebarFooter
        className="border-t p-6"
        style={{ background: "hsla(var(--card),0.8)" }}
      >
        <Button
          onClick={handleLogout}
          className="w-full font-bold py-2 rounded-lg shadow-md transition-all duration-150 text-base"
          style={{
            background:
              "linear-gradient(to right, hsl(var(--primary)), hsl(var(--primary)/.8))",
            color: "hsl(var(--primary-foreground))",
          }}
        >
          تسجيل الخروج
        </Button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
