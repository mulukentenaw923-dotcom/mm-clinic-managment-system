import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";
import { register as registerRequest } from "../../api/authApi";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const update = (event) =>
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.name.trim() || !form.email.trim() || !form.password) {
      return setError("Complete all required fields.");
    }
    if (form.password.length < 8) {
      return setError("Password must contain at least 8 characters.");
    }
    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    setIsSubmitting(true);
    try {
      await registerRequest({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      localStorage.setItem(
        "mau_pending_registration",
        JSON.stringify({ name: form.name.trim(), email: form.email.trim() }),
      );
      navigate("/login", { state: { accountCreated: true } });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to create your account. Check that the backend is running and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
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
      <form className="login-card register-card" onSubmit={submit}>
        <div className="login-heading">
          <div className="login-icon"><UserRound size={22} /></div>
          <h1>Create account</h1>
          <p>Register a staff account for the clinic portal</p>
        </div>
        {error && <div className="form-error">{error}</div>}
        <label>
          Full name
          <div className="input-with-icon">
            <UserRound size={17} />
            <input name="name" value={form.name} onChange={update} placeholder="Enter full name" />
          </div>
        </label>
        <label>
          Staff email
          <div className="input-with-icon">
            <Mail size={17} />
            <input type="email" name="email" value={form.email} onChange={update} placeholder="name@mau.edu.ng" />
          </div>
        </label>
        <label>
          Password
          <div className="input-with-icon">
            <LockKeyhole size={17} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={update}
              placeholder="At least 8 characters"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </label>
        <label>
          Confirm password
          <div className="input-with-icon">
            <LockKeyhole size={17} />
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={update}
              placeholder="Re-enter password"
            />
          </div>
        </label>
        <button className="btn btn-primary login-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
        <p className="login-help">Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </main>
  );
}
