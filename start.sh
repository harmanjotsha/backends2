#!/bin/bash

# Appointment Booking API - Startup Script

echo ""
echo "╔════════════════════════════════════════════════╗"
echo "║  Appointment Booking API - Startup Script    ║"
echo "╚════════════════════════════════════════════════╝"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed!"
    echo ""
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found!"
    echo "📄 Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ .env created! Please configure MongoDB URI if needed."
    echo ""
fi

# Display environment info
echo "═══════════════════════════════════════════════"
echo "🔧 Environment Configuration:"
echo "═══════════════════════════════════════════════"
grep -E "PORT|NODE_ENV|MONGODB_URI" .env | sed 's/^/   /'
echo "═══════════════════════════════════════════════"
echo ""

# Ask user for mode
echo "Choose startup mode:"
echo "1) Development (with auto-reload)"
echo "2) Production"
read -p "Enter choice (1 or 2): " choice

echo ""

if [ "$choice" = "1" ]; then
    echo "🚀 Starting server in DEVELOPMENT mode..."
    echo "   (Auto-reload enabled - press Ctrl+C to stop)"
    echo ""
    npm run dev
elif [ "$choice" = "2" ]; then
    echo "🚀 Starting server in PRODUCTION mode..."
    echo "   (Press Ctrl+C to stop)"
    echo ""
    npm start
else
    echo "❌ Invalid choice! Using default (development mode)..."
    npm run dev
fi
