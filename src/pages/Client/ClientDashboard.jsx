import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { LayoutDashboard, PlusCircle, FileText, Settings } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import './Client.css';

const CLIENT_LINKS = [
  { label: 'Dashboard', to: '/client', icon: LayoutDashboard },
  { label: 'Post a Job', to: '/client/post-job', icon: PlusCircle },
  { label: 'Proposals', to: '/client/proposals', icon: FileText },
  { label: 'Settings', to: '/client/settings', icon: Settings },
];

const ClientDashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout sidebarTitle="Client Portal" sidebarLinks={CLIENT_LINKS} />}>
        <Route index element={<ClientOverview />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="proposals" element={<div className="p-4">Proposals Page (Coming Soon)</div>} />
      </Route>
    </Routes>
  );
};

const ClientOverview = () => (
  <div className="client-overview">
    <div className="page-header">
      <h1 className="page-title">Welcome back, Client!</h1>
      <Button icon={PlusCircle}>Post New Job</Button>
    </div>

    <div className="stats-grid">
      <StatCard label="Active Jobs" value="3" />
      <StatCard label="Total Spent" value="$1,250" />
      <StatCard label="Proposals" value="12" />
    </div>

    <div className="recent-section">
      <h2 className="section-subtitle">Recent Job Postings</h2>
      <div className="jobs-list">
        <JobCard title="React Developer needed for E-commerce" budget="$500 - $1000" proposals={5} status="Active" />
        <JobCard title="Logo Design for Startup" budget="$200" proposals={12} status="Hiring" />
        <JobCard title="SEO Optimization" budget="$300" proposals={2} status="Active" />
      </div>
    </div>
  </div>
);

const PostJob = () => (
  <div className="post-job-page">
    <h1 className="page-title">Post a New Job</h1>
    <Card className="form-card">
      <form className="job-form">
        <Input label="Job Title" placeholder="e.g. Need a React Developer" />
        <div className="form-row">
          <Input label="Budget ($)" placeholder="500" type="number" />
          <Input label="Duration" placeholder="e.g. 1 month" />
        </div>
        <div className="form-group">
          <label className="input-label">Description</label>
          <textarea className="input-field textarea" rows="5" placeholder="Describe your project..."></textarea>
        </div>
        <div className="form-actions">
          <Button variant="outline">Cancel</Button>
          <Button>Post Job</Button>
        </div>
      </form>
    </Card>
  </div>
);

const StatCard = ({ label, value }) => (
  <Card className="stat-card">
    <p className="stat-label">{label}</p>
    <p className="stat-value">{value}</p>
  </Card>
);

const JobCard = ({ title, budget, proposals, status }) => (
  <Card className="job-row">
    <div className="job-info">
      <h3 className="job-title">{title}</h3>
      <p className="job-meta">Budget: {budget} • {proposals} Proposals</p>
    </div>
    <div className="job-status">
      <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
    </div>
  </Card>
);

export default ClientDashboard;
