import { AppSidebar } from "@/components/Sidebar/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/Sidebar/theme-provider.jsx";

export default function SideBar({ children }) {
  const { theme, setTheme } = useTheme();

  return (
    <SidebarProvider>
      <SidebarInset>
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b px-4 bg-background">
          {/* Theme toggle  */}
          <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
            <button
              className={`rounded-md p-2 transition-colors ${
                theme === "light"
                  ? "bg-background shadow-sm"
                  : "hover:bg-background"
              }`}
              onClick={() => setTheme("light")}
            >
              <Sun className="h-4 w-4" />
            </button>
            <button
              className={`rounded-md p-2 transition-colors ${
                theme === "dark"
                  ? "bg-background shadow-sm"
                  : "hover:bg-background"
              }`}
              onClick={() => setTheme("dark")}
            >
              <Moon className="h-4 w-4" />
            </button>
          </div>

          <SidebarTrigger className="-mr-1 ml-auto rotate-180" />
        </header>
        <div className="flex-1 overflow-auto">{children}</div>
      </SidebarInset>
      <AppSidebar side="right" />
    </SidebarProvider>
  );
}
