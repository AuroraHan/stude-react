import React, { FC, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login: FC = () => {
  const nav = useNavigate();

  return (
    <div>
      <div>登陆页面</div>
      <button onClick={() => nav(-1)}>返回home</button>
    </div>
  );
};

export default Login;
