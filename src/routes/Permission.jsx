import { Context } from "@/hooks/Context";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

export const HandlerPermission = () => {
  const { userType } = useContext(Context);
  const navigate = useNavigate();

  if (userType === "Super Admin") {
    return [
      //   { path: "/dashboard", component: Dashboard },
    ];
  }

  if (userType === "Admin") {
    return [
      //   { path: "/dashboard", component: Dashboard },
    ];
  }

  if (userType === "Employee") {
    return [
      //   { path: "/dashboard", component: Dashboard },
    ];
  }

  return [];
};
