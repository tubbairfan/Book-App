import { useState } from "react";
import { registerUser, verifyOtp, resendOtp } from "../api/auth";
import { Link } from "react-router-dom";
import "./Auth.css";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);
  const [emailSent, setEmailSent] = useState("");
  const [error, setError] = useState(""); 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); 
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const data = await registerUser(form);
      setEmailSent(data.email);
      setShowOtp(true);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      await verifyOtp({ email: emailSent, otp });
      alert("Email verified! You can login now.");
      setShowOtp(false);
      setForm({ username: "", email: "", password: "" });
      setOtp("");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "OTP verification failed");
    }
  };

  const handleResendOtp = async () => {
    try {
      await resendOtp({ email: emailSent });
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Resend OTP failed");
    }
  };

  return (
    <div className="auth-container">
      {!showOtp ? (
        <form onSubmit={handleRegister}>
          <h2>Register</h2>

          {error && <p className="error-msg">{error}</p>}

          <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required />

          <button type="submit">Register</button>

          <div className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <h2>Verify OTP</h2>

          {error && <p className="error-msg">{error}</p>}

          <p>OTP sent to {emailSent}</p>
          <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} required />

          <button type="submit">Verify OTP</button>
          <button type="button" onClick={handleResendOtp}>Resend OTP</button>
        </form>
      )}
    </div>
  );
};

export default Register;
