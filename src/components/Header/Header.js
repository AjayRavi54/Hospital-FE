import "./Header.css";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Header = () => {
  const dispatch = useDispatch();
  const navigate  = useNavigate()
  const handleLogout = async () => {
    await dispatch(logout()); 
    navigate('/')
  };
  useEffect(()=>{
   
  },[])
  return (
    <div className="header">
      <h2 className="logo">My App</h2>

      <div className="user-section">
        <span className="username">Swagath</span>
        <div className="user-icon" onClick={()=>handleLogout()}>👤</div>
      </div>
    </div>
  );
};

export default Header;