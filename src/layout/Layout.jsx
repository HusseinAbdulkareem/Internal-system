import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import SideBar from "@/components/Sidebar/SideBar";
import { HandleRoutes } from "/src/routes/index.jsx";

import LoadingScreen from "@/components/ui/LoadingScreen";

function Layout() {
  const routes = HandleRoutes();

  return (
    <SideBar>
      <div className="p-6" dir="rtl">
        <Suspense fallback={<LoadingScreen />}>
          <Routes>
            {routes?.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.component />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </SideBar>
  );
}

export default Layout;
