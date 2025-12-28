import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import ProductService from '../../services/ProductService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ProductLifecycle = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const prepareData = async () => {
      try {
        const products = await ProductService.getAllProducts().then(res => res.data);
        
        let inactiveCount = 0;
        let readyCount = 0;
        let launchedCount = 0;

        products.forEach(p => {
            const pStatus = p.P_Status !== undefined ? p.P_Status : p.p_status;
            const lStatus = p.L_Status !== undefined ? p.L_Status : p.l_status;

            const isInternalActive = (pStatus === 'ACTIVE' || pStatus === 1);
            
        
            const isMarketLaunched = (lStatus === 'LAUNCHED' || lStatus === 1);

            if (!isInternalActive) {
                inactiveCount++;
            } else if (isInternalActive && !isMarketLaunched) {
                readyCount++;
            } else if (isInternalActive && isMarketLaunched) {
                launchedCount++;
            }
        });

        setChartData({
          labels: ['Inactive (Retired)', 'Ready to Launch', 'Live in Market'],
          datasets: [
            {
              label: 'Product Status Distribution',
              data: [inactiveCount, readyCount, launchedCount],
              backgroundColor: ['#ef4444', '#f59e0b', '#3b82f6'], 
              borderColor: ['#dc2626', '#d97706', '#2563eb'],
              borderWidth: 1,
            },
          ],
        });
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data for lifecycle chart:", err);
        setLoading(false);
      }
    };

    prepareData();
  }, []);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Inventory Status Distribution' },
    },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 1 } }
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px' }}>
      <h2>Product Lifecycle Tracking</h2>
      <p>Monitor the distribution of products across Inactive, Pre-Launch, and Live phases.</p>
      
      {loading ? (
        <p>Loading Lifecycle Data...</p>
      ) : chartData ? (
        <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
          <Bar data={chartData} options={options} />
        </div>
      ) : (
        <p>No data available to display.</p>
      )}

      <div style={{ marginTop: '30px' }}>
        <h3>Lifecycle Stages</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginTop: '10px' }}>
        
          <div style={{ borderTop: '4px solid #ef4444', padding: '10px', background: '#fef2f2' }}>
            <strong>Inactive</strong>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              Products soft-deleted or removed from inventory.
            </p>
          </div>

          <div style={{ borderTop: '4px solid #f59e0b', padding: '10px', background: '#fffbeb' }}>
            <strong>Ready to Launch</strong>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              Created & Active internally, but pending market release.
            </p>
          </div>

          <div style={{ borderTop: '4px solid #3b82f6', padding: '10px', background: '#eff6ff' }}>
            <strong>Live (Launched)</strong>
            <p style={{ fontSize: '0.85rem', color: '#666' }}>
              Active products currently live and visible to customers.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductLifecycle;