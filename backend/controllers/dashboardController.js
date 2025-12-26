const Sale = require('../models/Sale');
const Product = require('../models/Product');

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Today's sales
    const todaySales = await Sale.find({
      createdAt: { $gte: today, $lt: tomorrow },
    });

    const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);
    const todayTransactions = todaySales.length;

    // Total products
    const totalProducts = await Product.countDocuments();

    // Low stock products
    const lowStockProducts = await Product.find({
      $expr: { $lte: ['$stock', '$minStockLevel'] },
      isActive: true,
    }).countDocuments();

    // Total revenue (all time)
    const allSales = await Sale.find({});
    const totalRevenue = allSales.reduce((sum, sale) => sum + sale.total, 0);

    res.json({
      todayRevenue,
      todayTransactions,
      totalProducts,
      lowStockProducts,
      totalRevenue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get best selling products
exports.getBestSellingProducts = async (req, res) => {
  try {
    const { limit = 10, startDate, endDate } = req.query;
    let query = {};

    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }

    const sales = await Sale.find(query).populate('items.product');

    const productSales = {};
    sales.forEach((sale) => {
      sale.items.forEach((item) => {
        const productId = item.product._id.toString();
        if (!productSales[productId]) {
          productSales[productId] = {
            product: item.product,
            quantity: 0,
            revenue: 0,
          };
        }
        productSales[productId].quantity += item.quantity;
        productSales[productId].revenue += item.total;
      });
    });

    const bestSellingProducts = Object.values(productSales)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, parseInt(limit));

    res.json(bestSellingProducts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get revenue by date
exports.getRevenueByDate = async (req, res) => {
  try {
    const { days = 7 } = req.query;

    const revenueData = [];
    const now = new Date();

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);

      const nextDate = new Date(date);
      nextDate.setDate(nextDate.getDate() + 1);

      const daySales = await Sale.find({
        createdAt: { $gte: date, $lt: nextDate },
      });

      const revenue = daySales.reduce((sum, sale) => sum + sale.total, 0);

      revenueData.push({
        date: date.toISOString().split('T')[0],
        revenue,
        transactions: daySales.length,
      });
    }

    res.json(revenueData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get inventory status
exports.getInventoryStatus = async (req, res) => {
  try {
    const totalValue = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ['$stock', '$price'] } },
        },
      },
    ]);

    const lowStockProducts = await Product.find({
      $expr: { $lte: ['$stock', '$minStockLevel'] },
      isActive: true,
    }).populate('category');

    res.json({
      totalInventoryValue: totalValue[0]?.totalValue || 0,
      lowStockCount: lowStockProducts.length,
      lowStockProducts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
