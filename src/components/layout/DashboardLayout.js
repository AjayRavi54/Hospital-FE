import Sidebar from "../../components/Sidebar/Sidebar";
import Header from "../Header/Header";
import { Outlet } from "react-router-dom";
import CircularIndeterminate from "../Loader/loader1"
import { useSelector } from "react-redux";
const DashboardLayout = () => {
  const {loading} = useSelector((state) => state.global)
  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <Header />
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;