// import React, { useEffect, useState } from 'react';
// import '../../styles/MarketAnalytics.css';
// import 'chart.js/auto';
// import { Bar, Line, Pie } from 'react-chartjs-2';
// import analyticsService from '../../services/AnalyticsService';
 
// export default function MarketAnalytics() {
//   const [data, setData] = useState(null);
//   const [error, setError] = useState(null);
 
//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         const analytics = await analyticsService.getAllAnalytics(); // ✅ await async call
//         setData(analytics);
//       } catch (err) {
//         console.error("Error loading analytics:", err);
//         setError(err);
//       }
//     };
//     loadData();
//   }, []);
 
//   if (error) return <div>Error loading analytics data.</div>;
//   if (!data) return <div>Loading analytics...</div>;
 
//   const campaignsChart = {
//     labels: data.campaignsPerProduct?.labels || [],
//     datasets: [
//       {
//         label: 'Campaigns',
//         data: data.campaignsPerProduct?.values || [],
//         backgroundColor: 'purple'
//       }
//     ]
//   };
 
//   const revenueChart = {
//     labels: data.revenuePerProduct?.labels || [],
//     datasets: [
//       {
//         label: 'Revenue ₹',
//         data: data.revenuePerProduct?.values || [],
//         backgroundColor: 'blue'
//       }
//     ]
//   };
 
//   const transactionsChart = {
//     labels: data.transactionsOverTime?.labels || [],
//     datasets: [
//       {
//         label: 'Transaction ₹',
//         data: data.transactionsOverTime?.values || [],
//         borderColor: 'orange',
//         fill: false
//       }
//     ]
//   };
 
//   const stockChart = {
//     labels: data.stockVsReorder?.labels || [],
//     datasets: [
//       {
//         label: 'Stock',
//         data: data.stockVsReorder?.stock || [],
//         backgroundColor: 'green'
//       },
//       {
//         label: 'Reorder Level',
//         data: data.stockVsReorder?.reorder || [],
//         backgroundColor: 'orange'
//       }
//     ]
//   };
 
//   const salesChart = {
//     labels: data.salesPerProduct?.labels || [],
//     datasets: [
//       {
//         label: 'Sales ₹',
//         data: data.salesPerProduct?.values || [],
//         backgroundColor: ['red', 'blue', 'green', 'orange', 'purple']
//       }
//     ]
//   };
 
//   const opts = { responsive: true };
 
//   return (
//     <div className="market-analytics">
//       <center><h2>Market Analytics</h2></center>
 
//       <div className="ma-card">
//         <h3>Stock vs Reorder Level</h3>
//         <div className="chart-wrapper"><Bar data={stockChart} options={opts} /></div>
//       </div>
 
//       <div className="ma-card">
//         <h3>Sales per Product</h3>
//         <div className="chart-wrapper"><Pie data={salesChart} options={opts} /></div>
//       </div>
 
//       <div className="ma-card">
//         <h3>Campaigns per Product</h3>
//         <div className="chart-wrapper"><Bar data={campaignsChart} options={opts} /></div>
//       </div>
 
//       <div className="ma-card">
//         <h3>Revenue per Product</h3>
//         <div className="chart-wrapper"><Bar data={revenueChart} options={opts} /></div>
//       </div>
 
//       <div className="ma-card">
//         <h3>Transactions Over Time</h3>
//         <div className="chart-wrapper"><Line data={transactionsChart} options={opts} /></div>
//       </div>
//     </div>
//   );
// }



import React, { useEffect, useState } from 'react';
import '../../styles/MarketAnalytics.css';
import 'chart.js/auto';
import { Bar, Line, Pie } from 'react-chartjs-2';
import analyticsService from '../../services/AnalyticsService';

export default function MarketAnalytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const analytics = await analyticsService.getAllAnalytics();
        setData(analytics);
      } catch (err) {
        console.error('Error loading analytics:', err);
        setError(err);
      }
    };
    loadData();
  }, []);

  if (error) return <div className="ma-page"><div className="ma-card error">Error loading analytics data.</div></div>;
  if (!data) return <div className="ma-page"><div className="ma-card">Loading analytics...</div></div>;

  // ---- Chart data objects ----
  const campaignsChart = {
    labels: data.campaignsPerProduct?.labels ?? [],
    datasets: [
      { label: 'Campaigns', data: data.campaignsPerProduct?.values ?? [], backgroundColor: 'var(--color-purple)' }
    ]
  };

  const revenueChart = {
    labels: data.revenuePerProduct?.labels ?? [],
    datasets: [
      { label: 'Revenue ₹', data: data.revenuePerProduct?.values ?? [], backgroundColor: 'var(--color-blue)' }
    ]
  };

  const transactionsChart = {
    labels: data.transactionsOverTime?.labels ?? [],
    datasets: [
      { label: 'Transaction ₹', data: data.transactionsOverTime?.values ?? [], borderColor: 'var(--color-orange)', backgroundColor: 'transparent', fill: false, tension: 0.3 }
    ]
  };

  const stockChart = {
    labels: data.stockVsReorder?.labels ?? [],
    datasets: [
      { label: 'Stock', data: data.stockVsReorder?.stock ?? [], backgroundColor: 'var(--color-green)' },
      { label: 'Reorder Level', data: data.stockVsReorder?.reorder ?? [], backgroundColor: 'var(--color-orange)' }
    ]
  };

  const salesChart = {
    labels: data.salesPerProduct?.labels ?? [],
    datasets: [
      { label: 'Sales ₹', data: data.salesPerProduct?.values ?? [], backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#8e44ad'] }
    ]
  };

  // ---- Shared chart options ----
  const chartOpts = {
    responsive: true,
    maintainAspectRatio: false, // allow CSS height to drive chart size
    plugins: {
      legend: { position: 'bottom', labels: { boxWidth: 12, usePointStyle: true } },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: { ticks: { maxRotation: 0, minRotation: 0 } },
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="ma-page">
      <header className="ma-header">
        <h2 className="ma-title">Market Analytics</h2>
        <p className="ma-subtitle">Overview of campaigns, revenue, transactions & stock</p>
      </header>

      <section className="ma-grid">
        {/* Stock vs Reorder */}
        <article className="ma-card">
          <div className="ma-card-header">
            <h3 className="ma-card-title">Stock vs Reorder Level</h3>
          </div>
          <div className="chart-wrapper">
            <Bar data={stockChart} options={chartOpts} />
          </div>
        </article>

        {/* Sales per Product */}
        <article className="ma-card">
          <div className="ma-card-header">
            <h3 className="ma-card-title">Sales per Product</h3>
          </div>
          <div className="chart-wrapper">
            <Pie data={salesChart} options={{ ...chartOpts }} />
          </div>
        </article>

        {/* Campaigns per Product */}
        <article className="ma-card">
          <div className="ma-card-header">
            <h3 className="ma-card-title">Campaigns per Product</h3>
          </div>
          <div className="chart-wrapper">
            <Bar data={campaignsChart} options={chartOpts} />
          </div>
        </article>

        {/* Revenue per Product */}
        <article className="ma-card">
          <div className="ma-card-header">
            <h3 className="ma-card-title">Revenue per Product</h3>
          </div>
          <div className="chart-wrapper">
            <Bar data={revenueChart} options={chartOpts} />
          </div>
        </article>

        {/* Transactions Over Time */}
        <article className="ma-card ma-span-2">
          <div className="ma-card-header">
            <h3 className="ma-card-title">Transactions Over Time</h3>
          </div>
          <div className="chart-wrapper tall">
            <Line data={transactionsChart} options={chartOpts} />
          </div>
        </article>
      </section>
    </div>
  );
}
