import React, { FC, useState } from "react";
import { Outlet } from "react-router-dom";

const OtherLayout: FC = () => {
  return (
    <>
      <div>otherheader</div>
      <div>
        <Outlet />
      </div>
      <div>otherheader</div>
    </>
  );
};

export default OtherLayout;
