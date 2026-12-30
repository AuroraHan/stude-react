import React, { FC, useState } from "react";
import { useParams } from "react-router-dom";

const List: FC = () => {
  const { _id = "" } = useParams();
  return <div>List {_id}</div>;
};

export default List;
