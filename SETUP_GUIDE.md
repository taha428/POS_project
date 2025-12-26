# MERN POS - Setup & Installation Guide

## Quick Start Guide

This guide will help you set up and run the MERN Stack Point of Sale Application.

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

## Installation Steps

### Step 1: Clone or Extract the Project

```bash
cd c:\Users\TAHA\Desktop\project
```

### Step 2: Setup Backend

#### 2.1 Navigate to Backend Directory
```bash
cd backend
```

#### 2.2 Install Dependencies
```bash
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB ODM)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- cors (cross-origin support)
- dotenv (environment variables)
- and more...

#### 2.3 Configure Environment Variables

Create/update the `.env` file in the `backend` folder:

```
MONGODB_URI=mongodb://localhost:27017/mern-pos
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/mern-pos?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

#### 2.4 Start MongoDB

**If using Local MongoDB:**
```bash
# On Windows Command Prompt
mongod
```

**If using MongoDB Atlas:**
- No local setup needed, just ensure your connection string in `.env` is correct

#### 2.5 Start Backend Server

```bash
# From the backend folder
npm run dev
```

You should see:
```
✓ MongoDB connected successfully
✓ Server running on port 5000
```

### Step 3: Setup Frontend

#### 3.1 Navigate to Frontend Directory
```bash
cd ../frontend
```

#### 3.2 Install Dependencies
```bash
npm install
```

This will install:
- react (UI library)
- react-router-dom (routing)
- redux & react-redux (state management)
- axios (HTTP client)
- and styling dependencies...

#### 3.3 Configure Environment Variables

Create/update the `.env` file in the `frontend` folder:

```
REACT_APP_API_URL=http://localhost:5000/api
```

#### 3.4 Start Frontend Development Server

```bash
# From the frontend folder
npm start
```

The application will automatically open at `http://localhost:3000`

## Running the Application

### Terminal 1 - Backend Server
```bash
cd c:\Users\TAHA\Desktop\project\backend
npm run dev
# Runs on http://localhost:5000
```

### Terminal 2 - Frontend Server
```bash
cd c:\Users\TAHA\Desktop\project\frontend
npm start
# Runs on http://localhost:3000
```

## First Time Usage

### 1. Access the Application
Open your browser and go to: `http://localhost:3000`

### 2. Create Admin Account
Click on "Register" and create an account with:
- Name: Admin User
- Email: admin@company.com
- Password: your_password

### 3. Login
Use your created credentials to login

### 4. Initial Setup
Once logged in as admin:
- Go to Products → Add categories first
- Add products to your inventory
- Set prices and stock levels
- Start creating sales using the POS interface

## Database Setup (Optional - Initial Data)

To add initial data to your database, you can:

1. Use MongoDB Compass (GUI tool)
2. Connect to your local MongoDB
3. Create collections and add sample data
4. Or use the frontend to add products

### Sample Categories to Add:
```json
{
  "name": "Electronics",
  "description": "Electronic devices and gadgets"
}

{
  "name": "Clothing",
  "description": "Apparel and fashion items"
}

{
  "name": "Food & Beverages",
  "description": "Food items and drinks"
}
```

## Building for Production

### Frontend Build
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `build/` folder.

### Backend Production
```bash
cd backend
# Update .env
NODE_ENV=production
MONGODB_URI=your_production_database_url

npm start
```

## Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:** Run `npm install` in the backend folder

### Issue: "MongoDB connection failed"
**Solution:** 
- Check if MongoDB is running
- Verify MONGODB_URI in .env
- Check firewall settings

### Issue: "Port 5000 already in use"
**Solution:** 
```bash
# Kill the process using port 5000
# Or change PORT in .env to 5001
```

### Issue: "CORS error" or "API call failed"
**Solution:**
- Ensure backend is running on port 5000
- Check REACT_APP_API_URL in frontend .env
- Verify backend .env has correct settings

### Issue: "Login not working"
**Solution:**
- Clear browser localStorage
- Check MongoDB connection
- Verify JWT_SECRET is set in backend .env

## Common Commands

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run dev          # Start development server
npm start            # Start production server

# Frontend
cd frontend
npm install          # Install dependencies
npm start            # Start development server
npm run build        # Create production build
```

## Project Structure Summary

```
project/
├── backend/          # Node.js/Express API
│   ├── config/       # Database configuration
│   ├── controllers/  # Business logic
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API endpoints
│   ├── middleware/   # Authentication, etc.
│   ├── .env          # Backend environment variables
│   └── server.js     # Entry point
│
└── frontend/         # React application
    ├── src/
    │   ├── components/  # Reusable components
    │   ├── pages/       # Page components
    │   ├── services/    # API services
    │   ├── store/       # Redux store
    │   └── styles/      # CSS files
    ├── public/          # Static files
    ├── .env             # Frontend environment variables
    └── package.json
```

## Features Quick Reference

### Authentication
- Register new user account
- Login with email and password
- Role-based access (Admin/Cashier)
- Secure JWT-based sessions

### Dashboard
- View today's revenue
- See transaction count
- Monitor inventory status
- Check best-selling products
- View 7-day revenue trends

### Point of Sale (POS)
- Add products to shopping cart
- Apply discounts
- Calculate taxes
- Select payment method
- Complete sale transaction

### Product Management
- Create new products
- Edit product details
- Delete products
- Track stock levels
- Set minimum stock alerts

### Sales History
- View all sales transactions
- Filter by date range
- Filter by payment method
- See invoice details
- Access transaction history

### Inventory Management
- Track stock levels
- Monitor low-stock items
- View inventory value
- Track stock history
- Automatic updates on sales

## Contact & Support

For issues or questions:
1. Check the README.md in the project root
2. Review error messages carefully
3. Check MongoDB connection
4. Verify all environment variables
5. Clear browser cache and restart

## Project Details

- **Course:** Web Engineering
- **Lab Engineer:** Sir Usama Usman
- **Team:** Taha Bilal (02-134231-104) & Rumaisa Rafiq (02-134231-056)
- **Stack:** MERN (MongoDB, Express, React, Node.js)

---

Happy coding! 🚀
