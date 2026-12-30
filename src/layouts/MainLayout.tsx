import React, { FC, useState } from "react";
import { Outlet } from "react-router-dom";
import styles from "./MainLayout.module.scss";

const MainLayout: FC = () => {
  return (
    <>
      <div className={styles["header-self"]}>header</div>
      <div className={styles["container-self"]}>
        <Outlet />
      </div>
      <div className={styles["foot-self"]}>foot</div>
    </>
  );
};

export default MainLayout;
