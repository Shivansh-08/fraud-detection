import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import { useSelector } from 'react-redux';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

const RiskChart = () => {
  const transactions = useSelector((state) => state.data.transactions);
  
  // Prepare Data: Take the last 20 transactions and reverse them (so time flows left to right)
  const dataPoints = [...transactions].slice(0, 20).reverse();

  const data = {
    labels: dataPoints.map((_, i) => i), // Simple index for X-axis
    datasets: [
      {
        label: 'Fraud Risk Score',
        data: dataPoints.map((tx) => tx.riskScore),
        borderColor: '#f43f5e', // Rose-500
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, 'rgba(244, 63, 94, 0.5)');
          gradient.addColorStop(1, 'rgba(244, 63, 94, 0)');
          return gradient;
        },
        tension: 0.4, // Smooth curves
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: '#fff',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { 
        mode: 'index',
        intersect: false,
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#cbd5e1',
        bodyColor: '#fff',
        borderColor: '#334155',
        borderWidth: 1
      }
    },
    scales: {
      x: { display: false }, // Hide X axis labels for clean look
      y: {
        min: 0,
        max: 100,
        grid: { color: '#334155' },
        ticks: { color: '#94a3b8' }
      }
    },
    animation: { duration: 0 } // Disable animation for instant real-time feel
  };

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg h-[400px]">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/>
        Live Risk Trend
      </h3>
      <div className="h-[320px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default RiskChart;