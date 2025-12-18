import { lazy, useContext, useEffect } from "react";
import { Context } from "@/hooks/Context";
import {
  BarChart,
  Building2,
  Layers,
  Users as UsersIcon,
  FileText,
  FilePlus,
  Bell,
  FolderKanban,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import NotificationProvider from "@/page/staff-reports/Notifaction";

const Dashboard = lazy(() => import("@/page/beneficiary-system/Dashbord"));
const Ministrys = lazy(() => import("@/page/beneficiary-system/Ministrys"));
const Entities = lazy(() => import("@/page/beneficiary-system/Entities"));
const Users = lazy(() => import("@/page/Users"));
const ReportsDashboard = lazy(() =>
  import("@/page/staff-reports/ReportsDashboard")
);
const Reports = lazy(() => import("@/page/staff-reports/Reports"));
const CreateReport = lazy(() => import("@/page/staff-reports/CreateReport"));
const ReportsSections = lazy(() =>
  import("@/page/staff-reports/ReportsSections")
);
const Portfolio = lazy(() =>
  import("@/components/Staff-Reports/users/Portfolio")
);

export const HandleRoutes = () => {
  const { userType, UserInfo } = useContext(Context);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userType) {
      localStorage.clear();
      navigate("/login", { replace: true });
    }
  });

  if (UserInfo === "Hussein Abdulkareem") {
    return [
      {
        path: "/",
        component: ReportsDashboard,
        icon: BarChart,
        name: "احصائيات التقارير",
      },

      {
        path: "/reports",
        component: Reports,
        icon: FileText,
        name: "التقرير اليومي",
      },

      {
        path: "/create-report",
        component: CreateReport,
        icon: FilePlus,
        name: "انشاء تقرير",
      },
      {
        path: "/reports-sections",
        component: ReportsSections,
        icon: FolderKanban,
        name: "الاقسام ",
      },

      {
        path: "/notifaction",
        component: NotificationProvider,
        icon: Bell,
        name: "الاشعارات",
      },

      { path: "/portfolio/:userId", component: Portfolio },

      {
        type: "header",
        name: "الجهات  المستفيدة",
      },

      {
        path: "/dashboard",
        component: Dashboard,
        icon: BarChart,
        name: " الجهات المستفيدة",
      },
      {
        path: "/ministrys",
        component: Ministrys,
        icon: Building2,
        name: "الوزارات",
      },
      {
        path: "/entities",
        component: Entities,
        icon: Layers,
        name: "التشكيلات",
      },

      {
        type: "header",
        name: " مستخدمين النظام",
      },
      { path: "/users", component: Users, icon: UsersIcon, name: "المستخدمين" },
    ];
  }

  if (UserInfo === "Najla Sadek") {
    return [
      {
        path: "/",
        component: ReportsDashboard,
        icon: BarChart,
        name: "احصائيات التقارير",
      },

      {
        path: "/reports",
        component: Reports,
        icon: FileText,
        name: "التقرير اليومي",
      },

      {
        path: "/create-report",
        component: CreateReport,
        icon: FilePlus,
        name: "انشاء تقرير",
      },
      {
        path: "/reports-sections",
        component: ReportsSections,
        icon: FolderKanban,
        name: "الاقسام ",
      },

      {
        path: "/notifaction",
        component: NotificationProvider,
        icon: Bell,
        name: "الاشعارات",
      },

      { path: "/portfolio/:userId", component: Portfolio },

      {
        type: "header",
        name: "الجهات  المستفيدة",
      },

      {
        path: "/dashboard",
        component: Dashboard,
        icon: BarChart,
        name: " الجهات المستفيدة",
      },
      {
        path: "/ministrys",
        component: Ministrys,
        icon: Building2,
        name: "الوزارات",
      },
      {
        path: "/entities",
        component: Entities,
        icon: Layers,
        name: "التشكيلات",
      },

      {
        type: "header",
        name: " مستخدمين النظام",
      },
      {
        path: "/users",
        component: Users,
        icon: UsersIcon,
        name: "المستخدمين",
      },
    ];
  }

  if (userType === "Super Admin") {
    return [
      {
        path: "/",
        component: ReportsDashboard,
        icon: BarChart,
        name: "احصائيات التقارير",
      },

      {
        path: "/reports-sections",
        component: ReportsSections,
        icon: FolderKanban,
        name: "الاقسام ",
      },

      {
        path: "/notifaction",
        component: NotificationProvider,
        icon: Bell,
        name: "الاشعارات",
      },

      {
        type: "header",
        name: "الجهات  المستفيدة",
      },

      {
        path: "/dashboard",
        component: Dashboard,
        icon: BarChart,
        name: " الجهات المستفيدة",
      },
      {
        path: "/ministrys",
        component: Ministrys,
        icon: Building2,
        name: "الوزارات",
      },
      {
        path: "/entities",
        component: Entities,
        icon: Layers,
        name: "التشكيلات",
      },

      {
        type: "header",
        name: " مستخدمين النظام",
      },
      {
        path: "/users",
        component: Users,
        icon: UsersIcon,
        name: "المستخدمين",
      },
    ];
  }

  if (userType === "Admin") {
    return [
      {
        path: "/",
        component: ReportsDashboard,
        icon: BarChart,
        name: "احصائيات التقارير",
      },

      {
        path: "/reports-sections",
        component: ReportsSections,
        icon: FolderKanban,
        name: "الاقسام ",
      },

      {
        path: "/notifaction",
        component: NotificationProvider,
        icon: Bell,
        name: "الاشعارات",
      },

      { path: "/portfolio/:userId", component: Portfolio },

      {
        type: "header",
        name: "الجهات  المستفيدة",
      },

      {
        path: "/dashboard",
        component: Dashboard,
        icon: BarChart,
        name: " الجهات المستفيدة",
      },
      {
        path: "/ministrys",
        component: Ministrys,
        icon: Building2,
        name: "الوزارات",
      },
      {
        path: "/entities",
        component: Entities,
        icon: Layers,
        name: "التشكيلات",
      },

      {
        type: "header",
        name: " مستخدمين النظام",
      },
      {
        path: "/users",
        component: Users,
        icon: UsersIcon,
        name: "المستخدمين",
      },
    ];
  }

  if (userType === "Employee") {
    return [
      {
        path: "/",
        component: CreateReport,
        icon: FilePlus,
        name: "  انشاء تقرير",
      },

      {
        path: "/report",
        component: Reports,
        icon: FilePlus,
        name: "   التقارير اليومية",
      },

      {
        path: "/notifaction",
        component: NotificationProvider,
        icon: Bell,
        name: "الاشعارات",
      },

      {
        type: "header",
        name: " الجهات المستفيدة ",
      },

      {
        path: "/dashboard",
        component: Dashboard,
        icon: FilePlus,
        name: " الجهات المستفيدة",
      },

      {
        path: "/formations",
        component: Entities,
        icon: FilePlus,
        name: "  التشكيلات",
      },

      {
        path: "/ministries",
        component: Ministrys,
        icon: FilePlus,
        name: "  الوزارات",
      },

      {
        type: "header",
        name: " مستخدمين النظام",
      },

      {
        path: "/users",
        component: Users,
        icon: UsersIcon,
        name: "المستخدمين",
      },

      { path: "/portfolio/:userId", component: Portfolio },
    ];
  }
};
