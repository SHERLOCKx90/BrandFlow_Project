import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import userService from "../services/UserService";
import "../styles/Register.css";
import { User, Mail, Lock, CheckCircle } from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstError = "First Name not given!";
    if (!formData.lastName) newErrors.lastError = "Last Name not given!";
    if (!formData.email) newErrors.emailError = "Email not given!";
    if (!formData.username) newErrors.userError = "User Name not given!";
    if (!formData.password) newErrors.passError = "Password not given!";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmError = "Password does not match!";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    validate();
  }, [formData]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const isValid = validate();
    if (!isValid) {
      alert("Fix credential parameters first!");
      return;
    }

    const users = await userService.getUsers();
    const maxUserId = Math.max(...users.data.map((u) => u.userId), 100);
    const newUserId = maxUserId + 1;

    const { confirmPassword, ...userData } = formData;
    const newUser = {
      ...userData,
      userId: newUserId,
      role: "Sales",
      status: 1,
    };

    userService
      .postUser(newUser)
      .then((result) => {
        alert("User registered successfully!");
        console.log(result.data);
        navigate("/login");
      })
      .catch((err) => {
        console.log(err);
        alert("Error registering user!");
      });
  };

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Left image section */}
        <div className="register-container-left">
          <img
            src="/assets/registration-image.jpg"
            alt="register-image"
            className="image-register"
          />
        </div>

        {/* Right form section */}
        <div className="register-container-right">
          <form onSubmit={handleSubmit} noValidate>
            <h2 className="form-title">New to <span className="gradient-span">BrandFlow?</span></h2>
            <h3 className="register-subtitle">Let’s get you registered.</h3>
            <div className="form-group">
              <label>
                <User size={18} /> First Name
              </label>
              <input
                type="text"
                placeholder="Eg: John"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
              {errors.firstError && <span>{errors.firstError}</span>}
            </div>

            <div className="form-group">
              <label>
                <User size={18} /> Last Name
              </label>
              <input
                type="text"
                placeholder="Eg: Doe"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
              {errors.lastError && <span>{errors.lastError}</span>}
            </div>

            <div className="form-group">
              <label>
                <Mail size={18} /> Email
              </label>
              <input
                type="email"
                placeholder="Enter your mail"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.emailError && <span>{errors.emailError}</span>}
            </div>

            <div className="form-group">
              <label>
                <User size={18} /> User Name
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
                <Lock size={18} /> Password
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

            <div className="form-group">
              <label>
                <CheckCircle size={18} /> Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-Enter Password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.confirmError && <span>{errors.confirmError}</span>}
            </div>

            <button type="submit" className="register-btn">
              Register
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

export default Register;
