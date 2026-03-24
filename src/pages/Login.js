import "./Auth.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser,getUser } from "../redux/slices/authSlice"
import { useDispatch } from "react-redux"
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    let res = await dispatch(loginUser(form));
    let userdata = await dispatch(getUser())
    navigate("/dashboard")
  };
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input
          type="username"
          name="username"
          placeholder="username"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={handleLogin}>Login</button>

        <p onClick={() => navigate("/signup")}>
          Create Account
        </p>
      </div>
    </div>
  );
}

export default Login;