# MERN Stack Point of Sale (POS) Application

A modern, responsive web-based Point of Sale application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) for managing retail operations, inventory, and sales.

## Features

### Authentication & Authorization
- Secure login/logout with JWT tokens
- Password hashing using bcryptjs
- Role-based access control (Admin and Cashier roles)
- Session protection and token management

### Product Management
- CRUD operations for products and categories
- Product image support
- SKU management
- Stock tracking and low-stock alerts
- Automatic stock updates after sales

### Sales & Billing
- Point of Sale interface for creating invoices
- Shopping cart management
- Discount and tax calculations
- Multiple payment methods (Cash, Card, Check, Other)
- Receipt generation and transaction history
- Invoice numbering system

### Inventory Management
- Real-time inventory tracking
- Low-stock notifications
- Stock adjustment interface
- Inventory history tracking
- Automatic stock updates on sales

### Dashboard & Analytics
- Real-time sales statistics
- Revenue tracking (daily, weekly, monthly)
- Best-selling products analysis
- Inventory status overview
- Visual charts and tables
- Sales reports by date range

### API Features
- RESTful API with Express.js
- MongoDB database with Mongoose ODM
- Data validation and error handling
- CORS support for frontend communication

## Tech Stack

### Backend
- **Node.js & Express.js** - Server framework
- **MongoDB & Mongoose** - Database and ODM
- **JWT (jsonwebtoken)** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Dotenv** - Environment variables

### Frontend
- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Redux Toolkit** - State management
- **Axios** - HTTP client
- **Chart.js & react-chartjs-2** - Data visualization
- **CSS3** - Styling

## Project Structure

```
project/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── categoryController.js # Category management
│   │   ├── dashboardController.js # Analytics & reports
│   │   └── saleController.js    # Sales transactions
│   ├── middleware/
│   │   └── auth.js              # Authentication middleware
│   ├── models/
│   │   ├── User.js              # User schema
│   │   ├── Category.js          # Category schema
│   │   ├── Product.js           # Product schema
│   │   ├── Sale.js              # Sale schema
│   │   └── Inventory.js         # Inventory schema
│   ├── routes/
│   │   ├── authRoutes.js        # Auth endpoints
│   │   ├── categoryRoutes.js    # Category endpoints
│   │   ├── dashboardRoutes.js   # Dashboard endpoints
│   │   ├── productRoutes.js     # Product endpoints
│   │   └── saleRoutes.js        # Sales endpoints
│   ├── .env                     # Environment variables
│   ├── .gitignore               # Git ignore rules
│   ├── package.json             # Dependencies
│   └── server.js                # Main server file
│
└── frontend/
    ├── public/
    │   └── index.html           # HTML template
    ├── src/
    │   ├── components/
    │   │   ├── Login.js         # Login component
    │   │   ├── Register.js      # Register component
    │   │   ├── ProtectedRoute.js # Route protection
    │   │   └── Navbar.js        # Navigation bar
    │   ├── pages/
    │   │   ├── Dashboard.js     # Dashboard page
    │   │   ├── POS.js           # Point of Sale page
    │   │   ├── Products.js      # Products management
    │   │   └── Sales.js         # Sales history
    │   ├── services/
    │   │   ├── api.js           # Axios instance
    │   │   ├── authService.js   # Auth API calls
    │   │   ├── categoryService.js
    │   │   ├── dashboardService.js
    │   │   ├── productService.js
    │   │   └── saleService.js
    │   ├── store/
    │   │   ├── authSlice.js     # Redux slice for auth
    │   │   └── store.js         # Redux store config
    │   ├── styles/
    │   │   ├── Auth.css
    │   │   ├── Navbar.css
    │   │   ├── Dashboard.css
    │   │   ├── Products.css
    │   │   ├── Sales.css
    │   │   └── POS.css
    │   ├── App.js               # Main app component
    │   ├── App.css
    │   ├── index.js             # React entry point
    │   └── index.css            # Global styles
    ├── .env                     # Environment variables
    ├── .gitignore               # Git ignore rules
    └── package.json             # Dependencies
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   MONGODB_URI=mongodb://localhost:27017/mern-pos
   JWT_SECRET=your_jwt_secret_key_change_this
   PORT=5000
   NODE_ENV=development
   ```

4. For MongoDB Atlas, use:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-pos?retryWrites=true&w=majority
   ```

5. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update `.env` if your backend is on a different URL:
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. Start the React development server:
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `GET /api/auth/users` - Get all users (admin only)
- `PUT /api/auth/users/:id` - Update user (admin only)
- `DELETE /api/auth/users/:id` - Delete user (admin only)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)
- `GET /api/products/alerts/low-stock` - Get low stock alerts (protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create category (admin only)
- `PUT /api/categories/:id` - Update category (admin only)
- `DELETE /api/categories/:id` - Delete category (admin only)

### Sales
- `GET /api/sales` - Get all sales (protected)
- `GET /api/sales/:id` - Get sale by ID (protected)
- `POST /api/sales` - Create sale (protected)
- `GET /api/sales/report/summary` - Get sales report (protected)

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics (protected)
- `GET /api/dashboard/best-selling` - Get best-selling products (protected)
- `GET /api/dashboard/revenue` - Get revenue data (protected)
- `GET /api/dashboard/inventory` - Get inventory status (protected)

## User Roles

### Admin
- Full access to all features
- User management
- Product and category management
- View all sales and reports

### Cashier
- Access to POS interface
- Create sales transactions
- View sales history
- Access dashboard (read-only)

## Default Test Credentials

You can create test users through the registration page, or add them directly to MongoDB:

```json
{
  "name": "Admin User",
  "email": "admin@pos.com",
  "password": "password123",
  "role": "admin"
}

{
  "name": "Cashier User",
  "email": "cashier@pos.com",
  "password": "password123",
  "role": "cashier"
}
```

## Features in Detail

### Point of Sale (POS) Interface
- Real-time product list with stock levels
- Shopping cart management
- Dynamic calculations for subtotal, tax, and discount
- Multiple payment method selection
- Instant transaction processing

### Dashboard
- Today's revenue and transaction count
- Total products in inventory
- Low stock items alert
- Best-selling products ranking
- 7-day revenue chart
- Inventory value tracking

### Inventory Management
- Automatic stock updates on sales
- Low-stock threshold alerts
- Stock adjustment capabilities
- Inventory history tracking
- Restock date tracking

## Future Enhancements

- Barcode scanning integration
- Mobile app version
- Cloud deployment (Heroku, AWS, Azure)
- Advanced reporting and analytics
- Multi-store management
- Customer loyalty programs
- Email receipts
- SMS notifications
- Integration with payment gateways

## Troubleshooting

### Backend won't start
- Check MongoDB connection string
- Ensure MongoDB is running
- Check for port conflicts

### Frontend connection error
- Verify backend is running on port 5000
- Check REACT_APP_API_URL in .env
- Clear browser cache and restart

### Authentication issues
- Ensure JWT_SECRET is set
- Check token in localStorage
- Verify user role and permissions

## Deployment

### Backend Deployment (Heroku)
```bash
heroku create your-app-name
heroku config:set JWT_SECRET=your_secret
heroku config:set MONGODB_URI=your_mongodb_uri
git push heroku main
```

### Frontend Deployment (Vercel)
```bash
npm install -g vercel
vercel
```

## Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Submit a pull request

## License

MIT License - Feel free to use this project for educational and commercial purposes.

## Support

For issues and questions, please create an issue in the repository or contact the development team.

---

**Developed by:** Taha Bilal & Rumaisa Rafiq
**Course:** Web Engineering
**Lab Engineer:** Sir Usama Usman
