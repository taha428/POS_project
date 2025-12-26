# 🚀 MERN POS - Quick Reference Guide

## File Structure at a Glance

```
project/
├── 📂 backend/                    # Node.js/Express API Server
│   ├── config/database.js         # MongoDB connection
│   ├── controllers/               # Business logic (5 files)
│   ├── middleware/auth.js         # JWT authentication
│   ├── models/                    # MongoDB schemas (5 files)
│   ├── routes/                    # API endpoints (5 files)
│   ├── server.js                  # Main server
│   ├── package.json               # Dependencies
│   ├── .env                       # Environment variables
│   └── .gitignore
│
├── 📂 frontend/                   # React Application
│   ├── src/
│   │   ├── components/            # Reusable components (4)
│   │   ├── pages/                 # Page components (4)
│   │   ├── services/              # API services (6)
│   │   ├── store/                 # Redux store (2)
│   │   ├── styles/                # CSS files (6)
│   │   ├── App.js
│   │   └── index.js
│   ├── public/index.html
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── 📄 README.md                   # Full documentation
├── 📄 SETUP_GUIDE.md              # Installation guide
├── 📄 PROJECT_SUMMARY.md          # Implementation summary
├── 📄 CHECKLIST.md                # Completion checklist
├── 🔧 setup.bat                   # Windows setup script
├── 🔧 setup.sh                    # Linux/Mac setup script
└── 🐍 extract_pdf.py              # PDF utility script
```

---

## 🔧 Installation Commands

### Backend Setup
```bash
cd backend
npm install
# Edit .env file with MongoDB URI and JWT secret
npm run dev                    # Runs on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
# Edit .env file with API URL
npm start                      # Runs on http://localhost:3000
```

---

## 📡 API Endpoints Quick Reference

### Authentication (7 endpoints)
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/profile` - Get user profile
- `GET /api/auth/users` - List all users (admin)
- `PUT /api/auth/users/:id` - Update user (admin)
- `DELETE /api/auth/users/:id` - Delete user (admin)
- `POST /api/health` - Health check

### Products (6 endpoints)
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product details
- `POST /api/products` - Create product (admin)
- `PUT /api/products/:id` - Update product (admin)
- `DELETE /api/products/:id` - Delete product (admin)
- `GET /api/products/alerts/low-stock` - Low stock items

### Categories (5 endpoints)
- `GET /api/categories` - List categories
- `GET /api/categories/:id` - Get category
- `POST /api/categories` - Create category (admin)
- `PUT /api/categories/:id` - Update category (admin)
- `DELETE /api/categories/:id` - Delete category (admin)

### Sales (4 endpoints)
- `GET /api/sales` - List sales transactions
- `GET /api/sales/:id` - Get sale details
- `POST /api/sales` - Create new sale
- `GET /api/sales/report/summary` - Sales report

### Dashboard (4 endpoints)
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/best-selling` - Best products
- `GET /api/dashboard/revenue` - Revenue data
- `GET /api/dashboard/inventory` - Inventory status

---

## 🔑 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/mern-pos
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 👥 Default User Roles

### Admin Role
- ✅ Full system access
- ✅ User management
- ✅ Product management
- ✅ Category management
- ✅ All reports and analytics

### Cashier Role
- ✅ Access to POS
- ✅ Create sales
- ✅ View sales history
- ✅ View dashboard (read-only)

---

## 🎯 Main Features

### 1. Authentication
- Register & Login
- JWT Token Management
- Role-Based Access Control
- Session Protection

### 2. Product Management
- Add/Edit/Delete Products
- Category Management
- Stock Tracking
- Price Management

### 3. POS System
- Shopping Cart
- Discount Application
- Tax Calculation
- Invoice Generation
- Receipt Printing

### 4. Inventory
- Real-time Stock Updates
- Low-Stock Alerts
- Stock History
- Inventory Reports

### 5. Dashboard
- Sales Statistics
- Revenue Tracking
- Best Sellers
- Inventory Status

---

## 🗄️ Database Collections

### Users
- name, email, password (hashed), role, isActive

### Categories
- name, description, image

### Products
- name, category, sku, price, cost, stock, minStockLevel

### Sales
- invoiceNumber, items, cashier, subtotal, tax, discount, total, paymentMethod

### Inventory
- product, quantity, lastRestockDate, history

---

## 🚀 Development Workflow

1. **Start MongoDB**
   ```bash
   mongod
   ```

2. **Terminal 1 - Backend**
   ```bash
   cd backend
   npm run dev
   ```

3. **Terminal 2 - Frontend**
   ```bash
   cd frontend
   npm start
   ```

4. **Access Application**
   - Open: http://localhost:3000
   - API: http://localhost:5000/api

---

## 📦 Dependencies

### Backend Key Packages
- express (web framework)
- mongoose (database)
- jsonwebtoken (JWT)
- bcryptjs (hashing)
- cors (cross-origin)
- dotenv (env management)

### Frontend Key Packages
- react (UI)
- react-router-dom (routing)
- @reduxjs/toolkit (state)
- axios (HTTP)
- chart.js (charts)

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` in appropriate folder |
| MongoDB connection error | Ensure mongod is running, check connection string |
| Port already in use | Change PORT in .env or kill process |
| CORS error | Check API URL in frontend .env |
| Login fails | Clear localStorage, verify JWT_SECRET |
| Blank dashboard | Check network tab for API errors |

---

## 📊 Project Statistics

- **Files Created:** 52+
- **API Endpoints:** 26
- **React Components:** 8
- **MongoDB Collections:** 5
- **Lines of Code:** 3000+
- **Development Time:** Full stack implementation

---

## ✅ Pre-Deployment Checklist

- [ ] Update JWT_SECRET
- [ ] Configure MongoDB URI
- [ ] Set NODE_ENV=production
- [ ] Update REACT_APP_API_URL
- [ ] Run `npm run build` in frontend
- [ ] Test all features
- [ ] Configure SSL/HTTPS
- [ ] Set up backups
- [ ] Review error logs
- [ ] Performance testing

---

## 📞 Quick Links

- **GitHub:** [Ready for version control]
- **MongoDB:** https://www.mongodb.com
- **Node.js:** https://nodejs.org
- **React:** https://react.dev
- **Express:** https://expressjs.com

---

## 🎓 Learning Resources

Check these files for in-depth information:
- **README.md** - Complete overview
- **SETUP_GUIDE.md** - Detailed setup
- **Project code comments** - Inline documentation

---

## ✨ Ready to Go!

Your MERN POS application is ready for:
- ✅ Local development
- ✅ Team collaboration
- ✅ Production deployment
- ✅ Feature expansion

**Happy coding! 🚀**

---

*Last Updated: December 26, 2025*
*Project: MERN Stack Point of Sale Application*
*Team: Taha Bilal & Rumaisa Rafiq*
