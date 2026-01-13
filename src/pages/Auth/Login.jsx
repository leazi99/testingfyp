import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login
    setTimeout(() => {
      setLoading(false);
      // For demo, just redirect to client dashboard
      navigate('/client');
    }, 1500);
  };

  return (
    <div className="auth-page">
      <Card className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Log in to Pailawork to continue</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <Input
            label="Email Address"
            placeholder="you@example.com"
            type="email"
            icon={Mail}
            required
          />
          <Input
            label="Password"
            placeholder="••••••••"
            type="password"
            icon={Lock}
            required
          />

          <div className="auth-options">
            <label className="checkbox-label">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <Link to="/forgot-password" class="auth-link">Forgot Password?</Link>
          </div>

          <Button type="submit" className="w-full" isLoading={loading}>
            Sign In <LogIn size={18} />
          </Button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link></p>
        </div>
      </Card>
    </div>
  );
};

export default Login;
