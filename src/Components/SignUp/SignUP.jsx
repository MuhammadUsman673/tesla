import React, { useState } from 'react';
import './SignUp.css';

const SignUp = ({ onBack }) => {
  const [formData, setFormData] = useState({
    region: '',
    language: '',
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [isHuman, setIsHuman] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="signup-overlay">
      <div className="signup-container">
        {/* Header */}
        <div className="signup-header">
          <div className="signup-logo">
            <svg viewBox="0 0 342 35" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 .1a9.7 9.7 0 0 0 7 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 0 0 7-7H0zm238.6 0h-6.8v34.8H263a9.7 9.7 0 0 0 6-6.8h-30.3V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4a13.6 13.6 0 0 0-8.7 7h39.9v-21h-31.2v-7h24zm116.2 28h6.7v-14h24.6v14h6.7v-21h-38zM85.3 7h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zm0 13.8h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zm0 14.1h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zM308.5 7h26a9.6 9.6 0 0 0 7-7h-40a9.6 9.6 0 0 0 7 7z" fill="currentColor"/>
            </svg>
          </div>
          <div className="language-selector">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" fill="currentColor"/>
            </svg>
            <span>en-US</span>
          </div>
        </div>

        {/* SignUp Form */}
        <div className="signup-content">
          <div className="signup-step">Step 1 of 3</div>
          <h1>Create Account</h1>
          
          <form onSubmit={handleSubmit}>
            {/* Region */}
            <div className="form-group">
              <label htmlFor="region">Region</label>
              <select
                id="region"
                name="region"
                value={formData.region}
                onChange={handleChange}
                required
              >
                <option value="">Select Region</option>
                <option value="us">United States</option>
                <option value="ca">Canada</option>
                <option value="uk">United Kingdom</option>
                <option value="eu">Europe</option>
              </select>
            </div>

            {/* Language */}
            <div className="form-group">
              <label htmlFor="language">Language</label>
              <select
                id="language"
                name="language"
                value={formData.language}
                onChange={handleChange}
                required
              >
                <option value="">Select Language</option>
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
              </select>
            </div>

            {/* First Name */}
            <div className="form-group">
              <label htmlFor="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Last Name */}
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            {/* reCAPTCHA */}
            <div className="recaptcha-container">
              <div className="recaptcha-box">
                <input
                  type="checkbox"
                  id="recaptcha"
                  checked={isHuman}
                  onChange={(e) => setIsHuman(e.target.checked)}
                />
                <label htmlFor="recaptcha">I am human</label>
                <div className="recaptcha-logo">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="14" stroke="#1c3aa9" strokeWidth="2"/>
                    <path d="M12 16l3 3 6-6" stroke="#1c3aa9" strokeWidth="2" fill="none"/>
                  </svg>
                  <div className="recaptcha-text">
                    <div className="recaptcha-brand">reCAPTCHA</div>
                    <div className="recaptcha-links">
                      <a href="#privacy">Privacy</a> - <a href="#terms">Terms</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="terms-text">
              <p>
                By clicking "Next", I understand and agree to Tesla's{' '}
                <a href="#privacy">Privacy Notice</a> and{' '}
                <a href="#terms">Terms of Use</a> for creating a Tesla Account and I{' '}
                <a href="#authorize">authorize Tesla</a> to contact me for account management 
                purposes via the contact information I provide. I understand calls or texts may 
                use automatic or computer-assisted dialing or pre-recorded messages. Normal 
                message and data rates apply.
              </p>
            </div>

            <button type="submit" className="next-btn">
              Next
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="signup-footer">
          <a href="#tesla">Tesla © 2025</a>
          <a href="#privacy">Privacy & Legal</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </div>
  );
};

export default SignUp;