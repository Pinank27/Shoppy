import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import './Dashboard.css';

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  if(window.localStorage.getItem('user')){
    return (
      <div className="dashboard-container">
        <Header toggleSidebar={toggleSidebar} />
        <div className="dashboard-body">
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
          <MainContent />
        </div>
      </div>
    );
  }
  else{
    return(
      <>
      <h1 style={{marginTop:"100px"}}>page not fount</h1>
      </>
    )
  }
  
};

export default Dashboard;
