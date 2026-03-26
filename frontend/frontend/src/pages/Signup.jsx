import React from 'react';
import './Auth.css';

const Signup = () => {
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
            type="email" 
            placeholder="Email Address" 
            className="auth-input" 
            required 
          />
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
          <input 
            type="password" 
            placeholder="Confirm Password" 
            className="auth-input" 
            required 
          />

          <button type="submit" className="auth-button">
            Sign Up &rarr;
          </button>
        </form>

        <div className="auth-footer" style={{ justifyContent: 'center' }}>
          <span style={{ fontSize: '12px', color: '#555' }}>
            Already have an account? <a href="/login" className="auth-link" style={{ fontWeight: 'bold' }}>Login</a>
          </span>
        </div>

      </div>
    </div>
  );
};

export default Signup;