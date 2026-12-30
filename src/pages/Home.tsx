import React, { FC, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "antd";

const Home: FC = () => {
  const nav = useNavigate();

  const clickHandler = () => {
    nav("/login");
  };

  return (
    <div>
      <Button onClick={clickHandler}>点击登录</Button>
      <br />
      <Link to="/login">点击登录</Link>
    </div>
  );
};

export default Home;
