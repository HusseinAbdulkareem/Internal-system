import React, { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
export const Context = createContext(null);
export const ContextProvider = ({ children }) => {
  const [token, setToken] = useState(Cookies.get("token") || null);
  const [userToken, setUserToken] = useState(
    Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null
  );

  useEffect(() => {
    if (token) {
      Cookies.set("token", token, {
        expires: 7,
      });
    } else {
      Cookies.remove("token");
    }

    if (userToken) {
      Cookies.set("user", JSON.stringify(userToken), {
        expires: 7,
      });
    } else {
      Cookies.remove("user");
    }
  }, [token, userToken]);

  const removeToken = () => {
    setToken(null);
    Cookies.remove("token");
  };
  const removeUserToken = () => {
    setUserToken(null);
    Cookies.remove("user");
  };

  const value = {
    token,
    setToken,
    userToken,
    setUserToken,
    removeToken,
    removeUserToken,
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
};
