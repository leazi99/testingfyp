import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import DashboardLayout from '../../layouts/DashboardLayout';
import { LayoutDashboard, PlusCircle, FileText, Settings, MessageSquare, Smartphone, CreditCard, LayoutGrid, List, Check } from 'lucide-react';
import Messages from '../Messages/Messages';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Input from '../../components/Input';
import './Client.css';

const CLIENT_LINKS = [
  { label: 'Dashboard', to: '/client', icon: LayoutDashboard },
  { label: 'Post a Job', to: '/client/post-job', icon: PlusCircle },
  { label: 'Proposals', to: '/client/proposals', icon: FileText },
  { label: 'Messages', to: '/client/messages', icon: MessageSquare },
  { label: 'Settings', to: '/client/settings', icon: Settings },
];

const ClientDashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout sidebarTitle="Client Portal" sidebarLinks={CLIENT_LINKS} />}>
        <Route index element={<ClientOverview />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="messages" element={<Messages />} />
        <Route path="proposals" element={<div className="p-4">Proposals Page (Coming Soon)</div>} />
      </Route>
    </Routes>
  );
};

const ClientOverview = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Client');

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (userInfo) {
      setUserName(userInfo.name.split(' ')[0]); // First name
    }
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs');
      const data = await res.json();
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));

      if (userInfo && Array.isArray(data)) {
        const myJobs = data.filter(job => job.client?._id === userInfo._id || job.client === userInfo._id);
        setJobs(myJobs);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="client-overview">
      <div className="welcome-header">
        <h1 className="welcome-title">Good evening, {userName}</h1>
      </div>

      <div className="onboarding-section">
        <div className="section-header">
          <h2>Last steps before you can hire</h2>
        </div>
        <div className="onboarding-cards">
          <OnboardingCard
            icon={Smartphone}
            title="Verify your phone number"
            desc="Confirm it's you, to be able to publish your first job post."
            action="Verify" // Placeholder action visual
          />
          <OnboardingCard
            icon={CreditCard}
            title="Add a billing method"
            desc="This can increase your hiring speed by up to 3x. There's no cost until you hire."
            action="Add"
          />
          <div className="onboarding-card verified">
            <div className="card-top">
              <div className="icon-wrapper success"><Check size={20} /></div>
            </div>
            <h3>Email address verified</h3>
            <div className="verified-badge"><Check size={16} /></div>
          </div>
        </div>
      </div>

      <div className="overview-section">
        <div className="section-header">
          <h2>Overview</h2>
          <div className="view-toggle">
            <button className="active"><LayoutGrid size={18} /></button>
            <button><List size={18} /></button>
          </div>
        </div>

        <div className="jobs-grid">
          {/* Always show a "Draft" card as a placeholder/example of the visual style user wanted */}
          <JobCard
            title="Untitled job post"
            status="Draft"
            isDraft={true}
          />

          {loading ? <p>Loading...</p> : (
            jobs.map(job => (
              <JobCard
                key={job._id}
                title={job.title}
                budget={`$${job.budget}`}
                proposals={0}
                status={job.status}
              />
            ))
          )}

          <div className="create-job-card" onClick={() => navigate('/client/post-job')}>
            <PlusCircle size={24} />
            <span>Post a job</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const PostJob = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePostJob = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const formData = new FormData(e.target);
    const jobData = {
      title: formData.get('title'),
      budget: formData.get('budget'),
      duration: formData.get('duration'),
      description: formData.get('description'),
    };

    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const token = userInfo?.token;

      if (!token) throw new Error('Not authenticated');

      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(jobData)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to post job');

      navigate('/client');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-job-page">
      <h1 className="page-title">Post a New Job</h1>
      <Card className="form-card">
        <form className="job-form" onSubmit={handlePostJob}>
          {error && <div className="text-red-500 mb-4">{error}</div>}
          <Input name="title" label="Job Title" placeholder="e.g. Need a React Developer" required />
          <div className="form-row">
            <Input name="budget" label="Budget ($)" placeholder="500" type="number" required />
            <Input name="duration" label="Duration" placeholder="e.g. 1 month" required />
          </div>
          <div className="form-group">
            <label className="input-label">Description</label>
            <textarea name="description" className="input-field textarea" rows="5" placeholder="Describe your project..." required></textarea>
          </div>
          <div className="form-actions">
            <Button variant="outline" type="button" onClick={() => navigate('/client')}>Cancel</Button>
            <Button type="submit" isLoading={loading}>Post Job</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

const OnboardingCard = ({ icon: Icon, title, desc }) => (
  <Card className="onboarding-card">
    <div className="card-top">
      <Icon size={24} strokeWidth={1.5} />
    </div>
    <div className="card-content">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{desc}</p>
    </div>
  </Card>
);

const JobCard = ({ title, budget, proposals, status, isDraft }) => (
  <Card className="job-card-new">
    <div className="job-card-header">
      <div className={`icon-placeholder ${isDraft ? 'draft' : ''}`}>
        {isDraft ? <FileText size={20} /> : <LayoutDashboard size={20} />}
      </div>
      {/* Three dots menu placeholder */}
      <span className="more-menu">•••</span>
    </div>
    <h3 className="job-title-new">{title}</h3>

    {isDraft ? (
      <span className="status-pill draft">Draft job post</span>
    ) : (
      <span className="status-pill active">{status}</span>
    )}

    {!isDraft && (
      <div className="job-meta-new">
        <span>{budget}</span>
        <span>{proposals} Proposals</span>
      </div>
    )}
  </Card>
);


export default ClientDashboard;
