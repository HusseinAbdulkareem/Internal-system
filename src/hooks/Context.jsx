import React, { createContext, useEffect, useState } from "react";
export const Context = createContext(null);
export const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(
    localStorage.getItem("accessToken") ||
      localStorage.getItem("accessToken") ||
      null
  );
  const [userToken, setUserToken] = useState(() => {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  });

  const userType = userToken?.userRole?.role?.name;
  const UserInfo = userToken?.user?.fullName;
  const id = userToken?.user?.id;

  // Clear all auth data if no token exists
  useEffect(() => {
    if (!token) {
      localStorage.removeItem("token");
      localStorage.clear("token");
      localStorage.removeItem("accessToken");
      localStorage.clear("accessToken");
      localStorage.removeItem("user");
      localStorage.clear("user");
      setUserToken(null);
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token, { expires: 1 });
      localStorage.setItem("accessToken", token);
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("accessToken");
    }

    if (userToken) {
      localStorage.setItem("user", JSON.stringify(userToken), { expires: 1 });
    } else {
      localStorage.removeItem("user");
    }
  }, [token, userToken]);

  const removeToken = () => {
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("accessToken");
  };

  const removeUserToken = () => {
    setUserToken(null);
    localStorage.removeItem("user");
  };

  const value = {
    token,
    setToken,
    userToken,
    setUserToken,
    removeToken,
    removeUserToken,
    userType,
    UserInfo,
    id,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
