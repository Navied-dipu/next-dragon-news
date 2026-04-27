import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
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
