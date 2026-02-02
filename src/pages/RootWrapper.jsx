import React from "react";
import { Outlet } from "react-router-dom";
import MainNavigation from "../component/MainNavigation.jsx";

function RootWrapper() {
  return (
    <div>
      <MainNavigation />
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}

export default RootWrapper;
