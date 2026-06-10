import "./App.css";

function Login({ onLogin,onsignup }) {
  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Welcome Back</h1>

        <p>
          Login to your AI SaaS platform
        </p>

        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />

        <button onClick={onLogin}>
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;
