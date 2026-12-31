import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validators";

function Login() {
  const { loginDemo } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateLogin({ email, password });
    if (validationError) {
      setError(validationError);
      return;
    }

    const result = loginDemo({ email });
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError("");
    navigate("/dashboard");
  }

  return (
    <section className="auth-page">
      <div className="form-card auth-card">
        <h1>Welcome Back</h1>
        <p className="muted-text">
          Demo sign-in — this checks your demo email in LocalStorage and is not
          production-grade security.
        </p>

        {error && (
          <p className="alert alert-error" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="alex@school.edu"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter any password for demo"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Sign In (Demo)
          </button>
        </form>

        <p className="auth-footer">
          New here? <Link to="/register">Create a demo account</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
