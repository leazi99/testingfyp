import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { LayoutDashboard, Search, User, DollarSign, MessageSquare } from 'lucide-react';
import Messages from '../Messages/Messages';
import Card from '../../components/Card';
import Button from '../../components/Button';
import './Freelancer.css';

const FREELANCER_LINKS = [
  { label: 'Dashboard', to: '/freelancer', icon: LayoutDashboard },
  { label: 'Browse Jobs', to: '/freelancer/jobs', icon: Search },
  { label: 'My Profile', to: '/freelancer/profile', icon: User },
  { label: 'Messages', to: '/freelancer/messages', icon: MessageSquare },
  { label: 'Earnings', to: '/freelancer/earnings', icon: DollarSign },
];

const FreelancerDashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout sidebarTitle="Freelancer" sidebarLinks={FREELANCER_LINKS} />}>
        <Route index element={<FreelancerOverview />} />
        <Route path="jobs" element={<BrowseJobs />} />
        <Route path="messages" element={<Messages />} />
        <Route path="profile" element={<div className="p-4">Profile Page (Coming Soon)</div>} />
      </Route>
    </Routes>
  );
};

const FreelancerOverview = () => (
  <div className="freelancer-overview">
    <h1 className="page-title">Welcome back, Freelancer!</h1>

    <div className="stats-grid">
      <StatCard label="Earnings" value="$0" />
      <StatCard label="Active Jobs" value="0" />
      <StatCard label="Applied" value="0" />
    </div>

    <div className="recent-section">
      <h2 className="section-subtitle">Start Browsing</h2>
      <p>Go to "Browse Jobs" to find work.</p>
    </div>
  </div>
);

const BrowseJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setJobs(data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="browse-jobs">
      <h1 className="page-title">Browse Jobs</h1>
      <div className="jobs-list">
        {loading ? <p>Loading...</p> : jobs.length === 0 ? <p>No jobs found.</p> : (
          jobs.map(job => (
            <JobListing
              key={job._id}
              id={job._id}
              title={job.title}
              client={job.client?.name || 'Unknown Client'}
              clientId={job.client?._id}
              budget={`$${job.budget}`}
              tags={[job.duration || 'Flexible']}
            />
          ))
        )}
      </div>
    </div>
  );
};

const StatCard = ({ label, value }) => (
  <Card className="stat-card">
    <p className="stat-label">{label}</p>
    <p className="stat-value">{value}</p>
  </Card>
);

import { useNavigate } from 'react-router-dom';

const JobListing = ({ id, title, client, clientId, budget, tags }) => {
  const navigate = useNavigate();

  const handleApply = async () => {
    const coverLetter = window.prompt("Enter your cover letter:");
    if (!coverLetter) return;
    const bidAmount = window.prompt("Enter your bid amount ($):");
    if (!bidAmount) return;

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const token = userInfo?.token;

      if (!token) {
        alert("You must be logged in to apply.");
        return;
      }

      const res = await fetch(`/api/proposals/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ coverLetter, bidAmount })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to apply');

      alert("Application submitted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleContactClient = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const token = userInfo?.token;

      if (!token) {
        alert("You must be logged in to contact the client.");
        return;
      }

      if (!clientId) {
        alert("Client information missing.");
        return;
      }

      const res = await fetch('/api/chat/conversation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ senderId: userInfo._id, receiverId: clientId })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to start conversation');

      navigate('/freelancer/messages');
      // In a real app, we'd pass the new conversation ID to select it automatically
    } catch (err) {
      console.error(err);
      alert('Could not start conversation');
    }
  };

  return (
    <Card className="job-listing" hover>
      <div className="job-header">
        <h3 className="job-listing-title">{title}</h3>
        <span className="job-budget">{budget}</span>
      </div>
      <p className="job-client">Posted by {client}</p>
      <div className="job-tags">
        {tags.map((tag, i) => <span key={i} className="tag">{tag}</span>)}
      </div>
      <div className="job-actions" style={{ display: 'flex', gap: '10px' }}>
        <Button size="sm" onClick={handleApply}>Apply Now</Button>
        <Button size="sm" variant="outline" onClick={handleContactClient}>Contact Client</Button>
      </div>
    </Card>
  );
};


export default FreelancerDashboard;
