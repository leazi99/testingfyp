import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import './DashboardLayout.css';

const DashboardLayout = ({ sidebarTitle, sidebarLinks }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar title={sidebarTitle} links={sidebarLinks} />
      <main className="dashboard-main">
        <div className="dashboard-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
