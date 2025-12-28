import React, { useEffect, useState } from "react";
import userService from "../services/UserService";
import LocalStorageService from "../services/LocalStorageService";
import { User, Lock } from "lucide-react";
import "../styles/Login.css";

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const isValid = validate();

    if (!isValid) {
      alert("Fix credential parameters first!");
      return;
    }

    userService
      .getUserByUsername(formData.username)
      .then((result) => {
        let userData = result.data;
        if (userData.length === 0) {
          alert("No user found!");
        } else {
          let filteredUser = result.data.filter(
            (user) => user.password === formData.password
          );
          if (filteredUser.length > 0) {
            alert("Logged In Successfully!");
            const user = filteredUser[0];

            LocalStorageService.handleLogin(user);
            onLogin(user);
          } else {
            alert("Invalid Username or Password");
          }
        }
      })
      .catch((err) => {
        console.log(err);
        alert("Error fetching user!");
      });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.username) {
      newErrors.userError = "User Name not given!";
    }
    if (!formData.password) {
      newErrors.passError = "Password not given!";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate();
  }, [formData]);

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-container-left">
          <img
            src="/assets/login-image.jpg"
            alt="login-image"
            className="image-login"
          />
        </div>
        <div className="login-container-right">
          <form onSubmit={handleSubmit} noValidate>
            <h2 className="login-title">
              Already An <br />
              <span className="gradient-span">User?</span>
            </h2>
            <h2 className="login-subtitle">Login using your credentials.</h2>

            <div className="form-group">
              <label>
                <User size={18} color="black" /> User Name
              </label>
              <input
                type="text"
                placeholder="Enter your User Name"
                name="username"
                value={formData.username}
                onChange={handleChange}
              />
              {errors.userError && <span>{errors.userError}</span>}
            </div>

            <div className="form-group">
              <label>
                <Lock size={18} color="black" /> Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                name="password"
                value={formData.password}
                onChange={handleChange}
              />
              {errors.passError && <span>{errors.passError}</span>}
            </div>

            <button type="submit" className="login-btn">
              Login
            </button>
          </form>
        </div>
      </div>
      <section className="footer">
        <p className="footer-text">
          © 2025 TeamA - PG26JFR001. All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default Login;
