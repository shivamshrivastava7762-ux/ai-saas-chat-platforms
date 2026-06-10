import "./App.css";
function Signup({ onSignup, onLogin }) {

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Create Account</h1>

        <p>
          Join the AI SaaS platform today
        </p>

        <input
          type="text"
          placeholder="Full name"
        />

        <input
          type="email"
          placeholder="Email address"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button onClick={onSignup}>
   sign up
</button>

      </div>

    </div>
  );
}

export default Signup;