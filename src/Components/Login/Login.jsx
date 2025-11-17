  import React, { useState } from 'react';
  import { useNavigate } from 'react-router-dom';
  import './Login.css';

  const Login = () => {
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
      e.preventDefault();
      console.log('Email submitted:', email);
      // Add your login logic here
    };

    const handleCreateAccount = () => {
      navigate('/signup');
    };

    return (
      <div className="login-overlay">
        <div className="login-container">
          <header className="login-header">
            <div className="login-logo">
              <span>TESLA</span>
            </div>
            <div className="language-selector">
              <span>English</span>
            </div>
          </header>

          <main className="login-content">
            <h1>Sign In</h1>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>
              
              <button type="submit" className="next-btn">
                Next
              </button>
            </form>

            <div className="links-section">
              <a href="#forgot" className="trouble-link">
                Trouble Signing In?
              </a>
              
              <div className="divider">
                <span>OR</span>
              </div>
              
              <button 
                type="button" 
                className="create-account-btn"
                onClick={handleCreateAccount}
              >
                Create Account
              </button>
            </div>
          </main>

          <footer className="login-footer">
            <a href="#privacy">Privacy & Legal</a>
            <a href="#contact">Contact</a>
            <a href="#news">News</a>
            <a href="#get-updates">Get Updates</a>
            <a href="#locations">Locations</a>
          </footer>
        </div>
      </div>
    );
  };

  export default Login;