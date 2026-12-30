import React, { FC, useState } from "react";
import { Outlet } from "react-router-dom";

const MainLayout: FC = () => {
  return (
    <>
      <div>header</div>
      <div>
        <Outlet />
      </div>
      <div>foot</div>
    </>
  );
};

export default MainLayout;
