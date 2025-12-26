const Product = require('../models/Product');
const Category = require('../models/Category');

// Create product
exports.createProduct = async (req, res) => {
  try {
    const { name, category, sku, price, cost, stock, minStockLevel, description, image } = req.body;

    if (!name || !sku || !price) {
      return res.status(400).json({ message: 'Please provide required fields (name, sku, price)' });
    }

    const existingProduct = await Product.findOne({ sku });
    if (existingProduct) {
      return res.status(400).json({ message: 'Product with this SKU already exists' });
    }

    let categoryId = category;
    // If category not provided, use or create a default 'General' category
    if (!categoryId) {
      let defaultCategory = await Category.findOne({ name: 'General' });
      if (!defaultCategory) {
        defaultCategory = await Category.create({ name: 'General', description: 'Default category' });
      }
      categoryId = defaultCategory._id;
    }

    const product = new Product({
      name,
      category: categoryId,
      sku,
      price,
      cost,
      stock,
      minStockLevel,
      description,
      image,
    });

    await product.save();
    await product.populate('category');

    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const { category, isActive } = req.query;
    let query = {};

    if (category) query.category = category;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const products = await Product.find(query).populate('category');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get product by ID
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate('category');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update product
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, sku, price, cost, stock, minStockLevel, description, image, isActive } = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      { name, category, sku, price, cost, stock, minStockLevel, description, image, isActive, updatedAt: new Date() },
      { new: true }
    ).populate('category');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product updated successfully', product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete product
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get low stock products
exports.getLowStockProducts = async (req, res) => {
  try {
    const products = await Product.find({
      $expr: { $lte: ['$stock', '$minStockLevel'] },
      isActive: true,
    }).populate('category');

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
