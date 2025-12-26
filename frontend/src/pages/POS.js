import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import saleService from '../services/saleService';
import '../styles/POS.css';

const POS = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [discount, setDiscount] = useState(0);
  const [taxRate, setTaxRate] = useState(0.17); // 17% tax
  const [paymentMethod, setPaymentMethod] = useState('cash');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await productService.getAllProducts();
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.productId === product._id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          productId: product._id,
          name: product.name,
          price: product.price,
          quantity: 1,
          discount: 0,
        },
      ]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.productId === productId ? { ...item, quantity } : item
        )
      );
    }
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity - item.discount, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = subtotal * taxRate;
  const total = subtotal + tax - discount;

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Cart is empty');
      return;
    }

    try {
      const saleData = {
        items: cart.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          discount: item.discount,
        })),
        discount,
        tax,
        paymentMethod,
      };

      const response = await saleService.createSale(saleData);
      alert(`Sale created successfully! Invoice: ${response.data.sale.invoiceNumber}`);
      setCart([]);
      setDiscount(0);
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || 'Failed to create sale'}`);
    }
  };

  if (loading) {
    return <div className="loading">Loading POS...</div>;
  }

  return (
    <div className="pos-container">
      <div className="pos-grid">
        <div className="products-section">
          <h2>Products</h2>
          <div className="products-list">
            {products.filter((p) => p.isActive && p.stock > 0).map((product) => (
              <div key={product._id} className="product-item" onClick={() => addToCart(product)}>
                <p className="product-name">{product.name}</p>
                <p className="product-price">Rs {product.price}</p>
                <p className="product-stock">Stock: {product.stock}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-section">
          <h2>Shopping Cart</h2>
          <div className="cart-items">
            {cart.length === 0 ? (
              <p className="empty-cart">Cart is empty</p>
            ) : (
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map((item) => (
                    <tr key={item.productId}>
                      <td>{item.name}</td>
                      <td>Rs {item.price}</td>
                      <td>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.productId, parseInt(e.target.value))}
                        />
                      </td>
                      <td>Rs {(item.price * item.quantity - item.discount).toFixed(2)}</td>
                      <td>
                        <button onClick={() => removeFromCart(item.productId)}>Remove</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="checkout-section">
            <div className="summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>Rs {subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Tax ({(taxRate * 100).toFixed(0)}%):</span>
                <span>Rs {tax.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Discount:</span>
                <input
                  type="number"
                  min="0"
                  value={discount}
                  onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                />
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>Rs {total.toFixed(2)}</span>
              </div>
            </div>

            <div className="payment-method">
              <label htmlFor="payment">Payment Method:</label>
              <select
                id="payment"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="check">Check</option>
                <option value="other">Other</option>
              </select>
            </div>

            <button onClick={handleCheckout} className="checkout-btn">
              Complete Sale
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POS;
