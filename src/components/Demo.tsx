import { produce } from "immer";
import React, { FC, useState } from "react";
import styles from "./Demo.module.scss";

const Demo: FC = () => {
  const [userInfo, setUserInfo] = useState({
    name: "sss",
    age: 12,
  });

  const changeAge = () => {
    setUserInfo(
      produce((draft) => {
        draft.age = 21;
        draft.name = "444";
      }),
    );
  };

  return (
    <div>
      <h2 className={styles["title"]}>
        不可变
        <div className={styles["cont"]}>55555</div>
      </h2>
      <div>{JSON.stringify(userInfo)}</div>
      <button onClick={changeAge}>change</button>
    </div>
  );
};

export default Demo;
