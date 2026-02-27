import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-heading">Dashboard</h1>
      <div className="dashboard-buttons">
        
        <center>
        <button className="blue-button" onClick={() => navigate('/orders')}>
          Orders
        </button>
        <button className="blue-button" onClick={() => navigate('/medicinelist')}>
          Sales
        </button>
        </center>
      </div>
    </div>
  );
};

export default Dashboard;
