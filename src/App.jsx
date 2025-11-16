import React from "react";
import Layout from "./layout/Layout";
import Dashboard from "./page/Dashbord";
import { Routes, Route } from "react-router-dom";
import Ministrys from "./page/Ministrys";
import Users from "./page/Users";

function App() {
  return (
    <Layout>
      <div className="dashboard-container" dir="rtl">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ministrys" element={<Ministrys />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </div>
    </Layout>
  );
}

export default App;
