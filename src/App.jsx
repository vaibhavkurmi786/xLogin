import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(""); // "Welcome, user" or "Invalid username or password"
  const [showMessage, setShowMessage] = useState(false);
  const [showForm, setShowForm] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prevent action if either field empty (browser required normally handles this)
    if (!username.trim() || !password.trim()) return;

    // Successful login -> show welcome message and hide the form
    if (username === "user" && password === "password") {
      setMessage("Welcome, user");
      setShowMessage(true);
      setShowForm(false); // <-- form hidden on success (matches screenshot 3)
    } else {
      // Invalid credentials -> show error, keep form visible
      setMessage("Invalid username or password");
      setShowMessage(true);
      setShowForm(true);
    }
  };

  return (
    <div className="page-root">
      <div className="card">
        <h1>Login Page</h1>

        {/* Message area appears under heading */}
        <div className="message-area" aria-live="polite">
          {showMessage && message && <p>{message}</p>}
        </div>

        {/* Show form only when showForm is true */}
        {showForm && (
          <form onSubmit={handleSubmit} aria-label="login-form">
            <div className="row">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="row">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit">Submit</button>
          </form>
        )}
      </div>
    </div>
  );
}
