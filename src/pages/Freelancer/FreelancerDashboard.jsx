import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { LayoutDashboard, Search, User, DollarSign } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import './Freelancer.css';

const FREELANCER_LINKS = [
  { label: 'Dashboard', to: '/freelancer', icon: LayoutDashboard },
  { label: 'Browse Jobs', to: '/freelancer/jobs', icon: Search },
  { label: 'My Profile', to: '/freelancer/profile', icon: User },
  { label: 'Earnings', to: '/freelancer/earnings', icon: DollarSign },
];

const FreelancerDashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout sidebarTitle="Freelancer" sidebarLinks={FREELANCER_LINKS} />}>
        <Route index element={<FreelancerOverview />} />
        <Route path="jobs" element={<BrowseJobs />} />
        <Route path="profile" element={<div className="p-4">Profile Page (Coming Soon)</div>} />
      </Route>
    </Routes>
  );
};

const FreelancerOverview = () => (
  <div className="freelancer-overview">
    <h1 className="page-title">Welcome back, Freelancer!</h1>

    <div className="stats-grid">
      <StatCard label="Earnings" value="$4,500" />
      <StatCard label="Active Jobs" value="2" />
      <StatCard label="Applied" value="8" />
    </div>

    <div className="recent-section">
      <h2 className="section-subtitle">Recommended for You</h2>
      <div className="jobs-list">
        <JobListing
          title="Frontend Developer for SaaS"
          client="TechCorp Inc."
          budget="$1500"
          tags={['React', 'Node.js']}
        />
        <JobListing
          title="UI/UX Designer for Mobile App"
          client="CreativeStudio"
          budget="$800"
          tags={['Figma', 'Mobile']}
        />
      </div>
    </div>
  </div>
);

const BrowseJobs = () => (
  <div className="browse-jobs">
    <h1 className="page-title">Browse Jobs</h1>
    <div className="jobs-filter">
      {/* Filter UI could go here */}
    </div>
    <div className="jobs-list">
      <JobListing title="E-commerce Website" client="ShopifyStore" budget="$2000" tags={['Shopify', 'Liquid']} />
      <JobListing title="Script for Video" client="YouTuber101" budget="$100" tags={['Writing', 'Script']} />
      <JobListing title="Python Automation" client="DataCo" budget="$500" tags={['Python', 'Selenium']} />
    </div>
  </div>
);

const StatCard = ({ label, value }) => (
  <Card className="stat-card">
    <p className="stat-label">{label}</p>
    <p className="stat-value">{value}</p>
  </Card>
);

const JobListing = ({ title, client, budget, tags }) => (
  <Card className="job-listing" hover>
    <div className="job-header">
      <h3 className="job-listing-title">{title}</h3>
      <span className="job-budget">{budget}</span>
    </div>
    <p className="job-client">Posted by {client}</p>
    <div className="job-tags">
      {tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
    </div>
    <div className="job-actions">
      <Button size="sm">Apply Now</Button>
    </div>
  </Card>
);

export default FreelancerDashboard;
