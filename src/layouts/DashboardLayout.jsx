import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import MessageWidget from '../components/Chat/MessageWidget';
import './DashboardLayout.css';

const DashboardLayout = ({ sidebarTitle, sidebarLinks }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar title={sidebarTitle} links={sidebarLinks} />
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-search">
            {/* Placeholder for global search if needed */}
          </div>
          <div className="header-actions">
            <MessageWidget />
            <div className="user-profile-pic">
              {/* Placeholder for user avatar */}
              <div className="avatar-circle">JP</div>
            </div>
          </div>
        </header>
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
