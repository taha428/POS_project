import React, { useState, useEffect } from 'react';
import saleService from '../services/saleService';
import '../styles/Sales.css';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    startDate: '',
    endDate: '',
    paymentMethod: '',
  });

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const response = await saleService.getAllSales(filter);
        setSales(response.data);
      } catch (error) {
        console.error('Error fetching sales:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, [filter]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);

  if (loading) {
    return <div className="loading">Loading sales...</div>;
  }

  return (
    <div className="sales-container">
      <h1>Sales History</h1>

      <div className="filter-section">
        <input
          type="date"
          name="startDate"
          value={filter.startDate}
          onChange={handleFilterChange}
          placeholder="Start Date"
        />
        <input
          type="date"
          name="endDate"
          value={filter.endDate}
          onChange={handleFilterChange}
          placeholder="End Date"
        />
        <select
          name="paymentMethod"
          value={filter.paymentMethod}
          onChange={handleFilterChange}
        >
          <option value="">All Payment Methods</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
          <option value="check">Check</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="sales-summary">
        <div className="summary-card">
          <h3>Total Sales</h3>
          <p>{sales.length}</p>
        </div>
        <div className="summary-card">
          <h3>Total Revenue</h3>
          <p>Rs {totalRevenue.toFixed(2)}</p>
        </div>
        <div className="summary-card">
          <h3>Average Transaction</h3>
          <p>Rs {sales.length > 0 ? (totalRevenue / sales.length).toFixed(2) : '0.00'}</p>
        </div>
      </div>

      <table className="sales-table">
        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Cashier</th>
            <th>Items</th>
            <th>Subtotal</th>
            <th>Tax</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale._id}>
              <td>{sale.invoiceNumber}</td>
              <td>{sale.cashier.name}</td>
              <td>{sale.items.length}</td>
              <td>Rs {sale.subtotal.toFixed(2)}</td>
              <td>Rs {sale.tax.toFixed(2)}</td>
              <td>Rs {sale.total.toFixed(2)}</td>
              <td>{sale.paymentMethod}</td>
              <td>{new Date(sale.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Sales;
