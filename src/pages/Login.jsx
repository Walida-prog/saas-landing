import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import Footer from "../components/Footer";
import "../App.css";
import heroImage from "../assets/hero.png";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      console.log("Login", { email, password });
    } else {
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      console.log("Signup", { email, password });
    }
  };

  return (
    <>
           
      <main className="auth-wrapper">
       
        <div className="auth-layout">

          {/* LEFT SIDE */}
          <div className="auth-left">
            <div className="auth-box">
              <h2>{isLogin ? "Welcome back" : "Create account"}</h2>
              <p className="auth-sub">
                {isLogin ? "Please enter your details" : "Start your free account"}
              </p>

              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {!isLogin && (
                  <input
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                )}

                <button type="submit" className="btn-primary auth-btn">
                  {isLogin ? "Sign in" : "Sign up"}
                </button>
              </form>

              <p className="auth-switch">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <span onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? " Sign up" : " Sign in"}
                </span>
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="auth-right">
            <img src={heroImage} alt="illustration" />
          </div>

        </div>
  
      </main>
    <button
          className="back-home-btn"
          onClick={() => navigate("/")}
         >
        ← Back to Home
        </button>
      <Footer />
    </>
  );
};

export default Login;