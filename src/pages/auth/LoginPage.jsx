import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const pendingRegistration = JSON.parse(
    localStorage.getItem("mau_pending_registration") || "null",
  );
  const [email, setEmail] = useState(
<<<<<<< HEAD
    pendingRegistration?.email || "",
  );
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
=======
    pendingRegistration?.email || "staff@mau.edu.ng",
  );
  const [password, setPassword] = useState("password");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const accountCreated = location.state?.accountCreated;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

<<<<<<< HEAD
  const submit = async (e) => {
    e.preventDefault();
    if (!email || !password) return setError("Enter your email and password.");
    setError("");
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to sign in. Check that the backend is running and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
=======
  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) return setError("Enter your email and password.");
    login(email, password);
    navigate("/dashboard");
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
  };

  return (
    <main className="login-shell">
      <section className="login-brand">
        <img src="/mau-logo.png" alt="MAU" />
        <div>
          <span>Modibbo Adama University</span>
          <strong>Clinic Management System</strong>
        </div>
      </section>
      <form className="login-card" onSubmit={submit}>
        {accountCreated && <div className="success-banner"><span>Account created. You can now sign in.</span></div>}
        <div className="login-heading">
          <div className="login-icon"><LockKeyhole size={22} /></div>
          <h1>Welcome back</h1>
          <p>Sign in to access the clinic portal</p>
        </div>
        {error && <div className="form-error">{error}</div>}
        <label>Staff email
          <div className="input-with-icon"><Mail size={17} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        </label>
        <label>Password
          <div className="input-with-icon">
            <LockKeyhole size={17} />
            <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </label>
        <div className="login-options"><label><input type="checkbox" /> Remember me</label><button type="button">Forgot password?</button></div>
<<<<<<< HEAD
        <button className="btn btn-primary login-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
=======
        <button className="btn btn-primary login-submit" type="submit">Sign in</button>
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
        <p className="login-help">New staff member? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  );
}
