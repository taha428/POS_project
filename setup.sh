#!/bin/bash
# Quick Setup Script for MERN POS Application

echo "🚀 MERN POS Application - Quick Setup Script"
echo "=============================================="

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install it first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

if ! command_exists npm; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ Node.js $(node -v) is installed"
echo "✅ npm $(npm -v) is installed"

# Check MongoDB
echo ""
echo "📦 MongoDB Status:"
if command_exists mongod; then
    echo "✅ MongoDB is installed"
else
    echo "⚠️  MongoDB is not installed or not in PATH"
    echo "   Install from: https://www.mongodb.com/try/download/community"
fi

# Setup Backend
echo ""
echo "🔧 Setting up Backend..."
cd backend || exit

if [ -d "node_modules" ]; then
    echo "✅ Backend dependencies already installed"
else
    echo "📥 Installing backend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Please create it with:"
    echo "    MONGODB_URI=mongodb://localhost:27017/mern-pos"
    echo "    JWT_SECRET=your_secret_key_here"
    echo "    PORT=5000"
fi

# Setup Frontend
echo ""
echo "🎨 Setting up Frontend..."
cd ../frontend || exit

if [ -d "node_modules" ]; then
    echo "✅ Frontend dependencies already installed"
else
    echo "📥 Installing frontend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Please create it with:"
    echo "    REACT_APP_API_URL=http://localhost:5000/api"
fi

# Summary
echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 Next Steps:"
echo "1. Ensure MongoDB is running (mongod)"
echo "2. In Terminal 1, run: cd backend && npm run dev"
echo "3. In Terminal 2, run: cd frontend && npm start"
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "📚 For more information, check README.md or SETUP_GUIDE.md"
