import React from 'react';
import './Auth.css';

const Login = () => {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        
        <div className="auth-logo">
          <h1>FASHION</h1>
          <h1>HUB</h1>
          <div className="auth-logo-divider"></div>
        </div>

        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="text" 
            placeholder="Username" 
            className="auth-input" 
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="auth-input" 
            required 
          />
          
          <div className="auth-options">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember Me</label>
          </div>

          <button type="submit" className="auth-button">
            Login &rarr;
          </button>
        </form>

        <div className="auth-footer">
          <a href="/forgot-password" className="auth-link">Forgot Password?</a>
          <a href="/signup" className="auth-link">Sign Up</a>
        </div>

      </div>
    </div>
  );
};

export default Login;