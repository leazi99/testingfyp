import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Briefcase, Code } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';
import './Auth.css';

const Signup = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('client'); // 'client' or 'freelancer'
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.target);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`,
          email,
          password,
          role
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Signup failed');
      }

      localStorage.setItem('userInfo', JSON.stringify(data));
      if (role === 'client') {
        navigate('/client');
      } else {
        navigate('/freelancer');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-page">
      <Card className="auth-card signup-card">
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join Pailawork today</p>
        </div>

        {/* Role Selection */}
        <div className="role-selector">
          <div
            className={`role-option ${role === 'client' ? 'active' : ''}`}
            onClick={() => setRole('client')}
          >
            <div className="role-icon"><Briefcase size={24} /></div>
            <div className="role-info">
              <span className="role-name">I'm a Client</span>
              <span className="role-desc">Hiring for a project</span>
            </div>
          </div>

          <div
            className={`role-option ${role === 'freelancer' ? 'active' : ''}`}
            onClick={() => setRole('freelancer')}
          >
            <div className="role-icon"><Code size={24} /></div>
            <div className="role-info">
              <span className="role-name">I'm a Freelancer</span>
              <span className="role-desc">Looking for work</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSignup} className="auth-form">
          {error && <div className="auth-error" style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
          <div className="form-row two-col">
            <Input name="firstName" label="First Name" placeholder="John" icon={User} required />
            <Input name="lastName" label="Last Name" placeholder="Doe" icon={User} required />
          </div>

          <Input
            name="email"
            label="Email Address"
            placeholder="you@example.com"
            type="email"
            icon={Mail}
            required
          />
          <Input
            name="password"
            label="Password"
            placeholder="Create a password"
            type="password"
            icon={Lock}
            required
          />

          <Button type="submit" className="w-full" isLoading={loading}>
            Create Account
          </Button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login" className="auth-link">Log In</Link></p>
        </div>
      </Card>
    </div>
  );
};

export default Signup;
