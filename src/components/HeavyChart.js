import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const HeavyChart = () => {
  // Generate large dataset
  const data = {
    labels: Array.from({length: 1000}, (_, i) => `Point ${i}`),
    datasets: [{
      label: 'Heavy Dataset',
      data: Array.from({length: 1000}, () => Math.random() * 100),
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }]
  };

  return (
    <div style={{height: '400px', width: '100%'}}>
      <Line data={data} />
    </div>
  );
};

export default HeavyChart;