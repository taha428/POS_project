import React, { useState, useEffect } from 'react';
import productService from '../services/productService';
import categoryService from '../services/categoryService';
import '../styles/Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    sku: '',
    price: '',
    cost: '',
    stock: '',
    minStockLevel: '',
    description: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          productService.getAllProducts(),
          categoryService.getAllCategories(),
        ]);
        setProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (err) {
        console.error('Error loading data:', err);
        setError('Failed to load products or categories');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (!newCategory.trim()) return;
    try {
      const res = await categoryService.createCategory({ name: newCategory.trim() });
      setCategories([...categories, res.data.category || res.data]);
      setNewCategory('');
      setSuccess('Category added');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add category';
      setError(msg);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      // Ensure numeric fields are numbers
      const payload = {
        ...formData,
        price: formData.price ? Number(formData.price) : 0,
        cost: formData.cost ? Number(formData.cost) : 0,
        stock: formData.stock ? Number(formData.stock) : 0,
        minStockLevel: formData.minStockLevel ? Number(formData.minStockLevel) : 0,
      };
      let response;
      if (editingId) {
        response = await productService.updateProduct(editingId, payload);
        const updated = response.data.product || response.data;
        setProducts(products.map((p) => (p._id === editingId ? updated : p)));
        setSuccess('Product updated successfully');
      } else {
        response = await productService.createProduct(payload);
        setProducts([...products, response.data.product]);
        setSuccess('Product added successfully');
      }
      setFormData({
        name: '',
        category: '',
        sku: '',
        price: '',
        cost: '',
        stock: '',
        minStockLevel: '',
        description: '',
      });
      setEditingId(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error adding product:', error);
      const msg = error.response?.data?.message || 'Failed to add product';
      setError(msg);
      setSuccess('');
    }
  };

  const handleToggleForm = () => {
    setError('');
    setSuccess('');
    setEditingId(null);
    setFormData({
      name: '',
      category: '',
      sku: '',
      price: '',
      cost: '',
      stock: '',
      minStockLevel: '',
      description: '',
    });
    setShowForm(!showForm);
  };

  const handleDelete = async (productId, productName) => {
    if (!window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      return;
    }
    try {
      await productService.deleteProduct(productId);
      setProducts(products.filter((p) => p._id !== productId));
      setSuccess('Product deleted successfully');
      setError('');
    } catch (error) {
      console.error('Error deleting product:', error);
      const msg = error.response?.data?.message || 'Failed to delete product';
      setError(msg);
      setSuccess('');
    }
  };

  const handleEdit = (product) => {
    setError('');
    setSuccess('');
    setEditingId(product._id);
    setFormData({
      name: product.name || '',
      category: product.category?._id || product.category || '',
      sku: product.sku || '',
      price: product.price ?? '',
      cost: product.cost ?? '',
      stock: product.stock ?? '',
      minStockLevel: product.minStockLevel ?? '',
      description: product.description || '',
    });
    setShowForm(true);
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="products-container">
      <div className="products-header">
        <h1>Products</h1>
        <button onClick={handleToggleForm} className="add-btn">
          {showForm ? 'Cancel' : editingId ? 'Update Product' : 'Add Product'}
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}


      {showForm && (
        <form onSubmit={handleAddProduct} className="product-form">
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
            <input
              type="text"
              name="sku"
              placeholder="SKU"
              value={formData.sku}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-row">
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleInputChange}
              required
            />
            <input
              type="number"
              name="cost"
              placeholder="Cost"
              value={formData.cost}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-row">
            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleInputChange}
            />
            <input
              type="number"
              name="minStockLevel"
              placeholder="Min Stock Level"
              value={formData.minStockLevel}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-row">
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="form-row add-category-row">
            <input
              type="text"
              name="newCategory"
              placeholder="New category name"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <button type="button" className="secondary-btn" onClick={handleAddCategory}>
              Add Category
            </button>
          </div>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleInputChange}
          />
          <button type="submit" className="submit-btn">
            {editingId ? 'Update Product' : 'Add Product'}
          </button>
        </form>
      )}

      <table className="products-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>SKU</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id}>
              <td>{product.name}</td>
              <td>{product.sku}</td>
              <td>Rs {product.price}</td>
              <td>{product.stock}</td>
              <td className={product.stock <= product.minStockLevel ? 'low-stock' : 'in-stock'}>
                {product.stock <= product.minStockLevel ? 'Low Stock' : 'In Stock'}
              </td>
              <td>
                <button className="secondary-btn" onClick={() => handleEdit(product)}>
                  Edit
                </button>
                <button
                  className="secondary-btn delete-btn"
                  onClick={() => handleDelete(product._id, product.name)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
