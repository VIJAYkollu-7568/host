import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AuthPage() {
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
  `${API_BASE_URL}/api/auth/signup`,
  signupData
);

      alert(response.data.message);
      setSignupData({ name: "", email: "", password: "" });
      setIsLogin(true);
    } catch (error) {
      alert("Signup failed");
      console.error(error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
  `${API_BASE_URL}/api/auth/login`,
  loginData
);

      if (response.data.message === "Invalid email or password") {
        alert(response.data.message);
        return;
      }

      localStorage.setItem("loggedInUser", JSON.stringify(response.data));
      navigate("/products");
    } catch (error) {
      alert("Login failed");
      console.error(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="title">Product App</h1>

        <div className="toggle-box">
          <button
            className={isLogin ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "toggle-btn active" : "toggle-btn"}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {isLogin ? (
          <form onSubmit={handleLogin} className="form">
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={loginData.email}
              onChange={handleLoginChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={loginData.password}
              onChange={handleLoginChange}
              required
            />
            <button type="submit" className="main-btn">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="form">
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              value={signupData.name}
              onChange={handleSignupChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={signupData.email}
              onChange={handleSignupChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={signupData.password}
              onChange={handleSignupChange}
              required
            />
            <button type="submit" className="main-btn">
              Signup
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;