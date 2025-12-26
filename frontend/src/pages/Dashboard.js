import React, { useState, useEffect } from 'react';
import dashboardService from '../services/dashboardService';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [bestProducts, setBestProducts] = useState([]);
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsRes, productsRes, revenueRes] = await Promise.all([
          dashboardService.getDashboardStats(),
          dashboardService.getBestSellingProducts({ limit: 5 }),
          dashboardService.getRevenueByDate({ days: 7 }),
        ]);

        setStats(statsRes.data);
        setBestProducts(productsRes.data);
        setRevenueData(revenueRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Today's Revenue</h3>
          <p className="stat-value">Rs {stats?.todayRevenue?.toFixed(2) || '0.00'}</p>
        </div>
        <div className="stat-card">
          <h3>Today's Transactions</h3>
          <p className="stat-value">{stats?.todayTransactions || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Total Products</h3>
          <p className="stat-value">{stats?.totalProducts || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Low Stock Items</h3>
          <p className="stat-value warning">{stats?.lowStockProducts || 0}</p>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="section">
          <h2>Best Selling Products</h2>
          <table className="products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {bestProducts.map((item) => (
                <tr key={item.product._id}>
                  <td>{item.product.name}</td>
                  <td>{item.quantity}</td>
                  <td>Rs {item.revenue?.toFixed(2) || '0.00'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="section">
          <h2>7-Day Revenue</h2>
          <table className="revenue-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Revenue</th>
                <th>Transactions</th>
              </tr>
            </thead>
            <tbody>
              {revenueData.map((item) => (
                <tr key={item.date}>
                  <td>{item.date}</td>
                  <td>Rs {item.revenue?.toFixed(2) || '0.00'}</td>
                  <td>{item.transactions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
