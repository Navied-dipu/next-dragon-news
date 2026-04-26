import React from "react";
import Navbar from "../component/shared/Navbar";
import Header from "../component/shared/Header";
import BreakingNews from "../component/shared/BreakingNews";

export default function Mainlayout({ children }) {
  return (
    <div>
      <Header></Header>
      <BreakingNews></BreakingNews>
      <Navbar></Navbar>

      {children}
    </div>
  );
}
