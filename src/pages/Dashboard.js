import React from 'react';
import HeavyChart from '../components/HeavyChart';
import ImageGallery from '../components/ImageGallery';

const Dashboard = () => {
  return (
    <div>
      <h1>Dashboard - Heavy Page</h1>
      <HeavyChart />
      <ImageGallery />
    </div>
  );
};

export default Dashboard;