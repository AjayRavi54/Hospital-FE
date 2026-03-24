import { useEffect } from "react";
import "./Dashboard.css"
const Dashboard = () => {

  useEffect(() => {
    fetchDashboard();
  }, []);
  const dummyapi = async () => {
    const token = localStorage.getItem("access_token");
    const response = await fetch("http://127.0.0.1:8000/api/dashboard/", {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });
  };

  const fetchDashboard = async () => {
    
  };

  return <button onClick={() => dummyapi()}>Dashboard</button>;
};

export default Dashboard;