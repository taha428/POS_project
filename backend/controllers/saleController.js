const Sale = require('../models/Sale');
const Product = require('../models/Product');
const Inventory = require('../models/Inventory');

// Generate invoice number
const generateInvoiceNumber = () => {
  const date = new Date();
  const timestamp = date.getTime();
  return `INV-${date.getFullYear()}-${timestamp}`;
};

// Create sale
exports.createSale = async (req, res) => {
  try {
    const { items, discount, tax, paymentMethod, notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Sale must contain at least one item' });
    }

    let subtotal = 0;
    const saleItems = [];

    // Process each item
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.productId} not found` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
      }

      const itemTotal = (product.price * item.quantity) - (item.discount || 0);
      subtotal += itemTotal;

      saleItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        discount: item.discount || 0,
        total: itemTotal,
      });

      // Update product stock
      product.stock -= item.quantity;
      await product.save();

      // Update inventory history
      const inventory = await Inventory.findOne({ product: product._id });
      if (inventory) {
        inventory.history.push({
          type: 'sale',
          quantityChange: -item.quantity,
          reference: 'Sale',
        });
        await inventory.save();
      }
    }

    const total = subtotal + (tax || 0) - (discount || 0);

    const sale = new Sale({
      invoiceNumber: generateInvoiceNumber(),
      cashier: req.user.userId,
      items: saleItems,
      subtotal,
      discount: discount || 0,
      tax: tax || 0,
      total,
      paymentMethod: paymentMethod || 'cash',
      notes: notes || '',
    });

    await sale.save();
    await sale.populate('cashier', 'name');
    await sale.populate('items.product', 'name sku price');

    res.status(201).json({ message: 'Sale created successfully', sale });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all sales
exports.getAllSales = async (req, res) => {
  try {
    const { startDate, endDate, paymentMethod } = req.query;
    let query = {};

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    if (paymentMethod) query.paymentMethod = paymentMethod;

    const sales = await Sale.find(query)
      .populate('cashier', 'name')
      .populate('items.product', 'name sku price')
      .sort({ createdAt: -1 });

    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get sale by ID
exports.getSaleById = async (req, res) => {
  try {
    const { id } = req.params;
    const sale = await Sale.findById(id)
      .populate('cashier', 'name')
      .populate('items.product', 'name sku price');

    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }

    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get sales report by date range
exports.getSalesReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let query = {};

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const sales = await Sale.find(query).populate('items.product');

    const totalSales = sales.length;
    const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalDiscount = sales.reduce((sum, sale) => sum + sale.discount, 0);
    const totalTax = sales.reduce((sum, sale) => sum + sale.tax, 0);

    res.json({
      totalSales,
      totalRevenue,
      totalDiscount,
      totalTax,
      averageTransactionValue: totalSales > 0 ? totalRevenue / totalSales : 0,
      sales,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
