import { Suspense } from "react";
import SideBar from "@/components/Sidebar/SideBar";
import LoadingScreen from "@/components/ui/LoadingScreen";

function Layout({ children }) {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <SideBar>{children}</SideBar>
    </Suspense>
  );
}

export default Layout;
