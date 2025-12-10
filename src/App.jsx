import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import Login from "./page/Login";
import { Context } from "./hooks/Context";

function App() {
  const { token } = useContext(Context);

  return (
    <Routes>
      {token ? (
        <Route path="/*" element={<Layout />} />
      ) : (
        <>
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </>
      )}
    </Routes>
  );
}

export default App;
