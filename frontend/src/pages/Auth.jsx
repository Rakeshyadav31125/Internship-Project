import { useState } from 'react';
import { api } from '../services/api';

const SECURITY_QUESTIONS = [
  'What was the name of your first school?',
  'What is your favorite pet\'s name?',
  'In which city were you born?',
  'What is the brand of your first car/bike?'
];

export default function Auth({ onLogin }) {
  const [view, setView] = useState('login'); 
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    securityQuestion: SECURITY_QUESTIONS[0],
    securityAnswer: ''
  });
  const [forgotForm, setForgotForm] = useState({
    email: '',
    securityQuestion: SECURITY_QUESTIONS[0],
    securityAnswer: '',
    newPassword: '',
    confirmNewPassword: ''
  });

  const toggleView = (newView) => {
    setView(newView);
    setError('');
    setSuccess('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await api.login({
        email: loginForm.email,
        password: loginForm.password
      });
      onLogin(data.manager);
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const data = await api.register({
        name: registerForm.name,
        email: registerForm.email,
        password: registerForm.password,
        securityQuestion: registerForm.securityQuestion,
        securityAnswer: registerForm.securityAnswer
      });
      setSuccess('Registration successful! You can now log in.');
      setView('login');
      setLoginForm({ email: registerForm.email, password: '' });
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (forgotForm.newPassword !== forgotForm.confirmNewPassword) {
      setError('New passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await api.forgotPassword({
        email: forgotForm.email,
        securityQuestion: forgotForm.securityQuestion,
        securityAnswer: forgotForm.securityAnswer,
        newPassword: forgotForm.newPassword
      });
      setSuccess('Password reset successfully! Please log in with your new password.');
      setView('login');
      setLoginForm({ email: forgotForm.email, password: '' });
    } catch (err) {
      setError(err.message || 'Verification or password reset failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <span className="logo-icon"></span>
              <h1>Smart Onboard</h1>
            </div>
            {view === 'login' && <h2>Welcome Back</h2>}
            {view === 'register' && <h2>Create Manager Account</h2>}
            {view === 'forgot' && <h2>Reset Your Password</h2>}
            <p className="auth-subtitle">
              {view === 'login' && 'Sign in to access your manager dashboard'}
              {view === 'register' && 'Enter your details to register as a manager'}
              {view === 'forgot' && 'Provide your security verification to set a new password'}
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          {view === 'login' && (
            <form onSubmit={handleLoginSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="manager@company.com"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <div className="label-row">
                  <label>Password</label>
                  <span className="auth-link-text" onClick={() => toggleView('forgot')}>
                    Forgot Password?
                  </span>
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
              <div className="auth-footer">
                Don't have an account?{' '}
                <span className="auth-link-text" onClick={() => toggleView('register')}>
                  Register here
                </span>
              </div>
            </form>
          )}

          {view === 'register' && (
            <form onSubmit={handleRegisterSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Arjun Sharma"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="arjun@company.com"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Confirm Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Security Question (used for recovery)</label>
                <select
                  value={registerForm.securityQuestion}
                  onChange={(e) => setRegisterForm({ ...registerForm, securityQuestion: e.target.value })}
                >
                  {SECURITY_QUESTIONS.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Security Answer</label>
                <input
                  type="text"
                  required
                  placeholder="Your private answer"
                  value={registerForm.securityAnswer}
                  onChange={(e) => setRegisterForm({ ...registerForm, securityAnswer: e.target.value })}
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Creating Account...' : 'Register Account'}
              </button>
              <div className="auth-footer">
                Already have an account?{' '}
                <span className="auth-link-text" onClick={() => toggleView('login')}>
                  Sign In
                </span>
              </div>
            </form>
          )}

          {view === 'forgot' && (
            <form onSubmit={handleForgotSubmit}>
              <div className="form-group">
                <label>Registered Email</label>
                <input
                  type="email"
                  required
                  placeholder="manager@company.com"
                  value={forgotForm.email}
                  onChange={(e) => setForgotForm({ ...forgotForm, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Security Question</label>
                <select
                  value={forgotForm.securityQuestion}
                  onChange={(e) => setForgotForm({ ...forgotForm, securityQuestion: e.target.value })}
                >
                  {SECURITY_QUESTIONS.map((q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Security Answer</label>
                <input
                  type="text"
                  required
                  placeholder="Your answer"
                  value={forgotForm.securityAnswer}
                  onChange={(e) => setForgotForm({ ...forgotForm, securityAnswer: e.target.value })}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>New Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={forgotForm.newPassword}
                    onChange={(e) => setForgotForm({ ...forgotForm, newPassword: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={forgotForm.confirmNewPassword}
                    onChange={(e) => setForgotForm({ ...forgotForm, confirmNewPassword: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? 'Resetting Password...' : 'Reset & Save Password'}
              </button>
              <div className="auth-footer">
                Remember your password?{' '}
                <span className="auth-link-text" onClick={() => toggleView('login')}>
                  Sign In
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
