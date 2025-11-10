#!/bin/bash

# Node.js Complete Architecture Guide - Setup Script
# Author: Arosha RJ

echo "🚀 Node.js Complete Architecture Guide - Setup"
echo "=============================================="
echo ""

# Check Node.js version
echo "📦 Checking Node.js version..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "⚠️  Warning: Node.js 18+ is recommended. Current version: $(node -v)"
else
    echo "✅ Node.js version: $(node -v)"
fi

# Check npm
echo ""
echo "📦 Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi
echo "✅ npm version: $(npm -v)"

# Install dependencies
echo ""
echo "📥 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env file if it doesn't exist
echo ""
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created from .env.example"
    echo "⚠️  Please update .env with your configuration"
else
    echo "✅ .env file already exists"
fi

# Create logs directory
echo ""
echo "📁 Creating logs directory..."
mkdir -p logs
echo "✅ Logs directory created"

# Build TypeScript
echo ""
echo "🔨 Building TypeScript..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ TypeScript build successful"
else
    echo "❌ TypeScript build failed"
    exit 1
fi

# Run a quick test
echo ""
echo "🧪 Running quick test..."
node dist/index.js &
SERVER_PID=$!
sleep 2

if ps -p $SERVER_PID > /dev/null; then
    echo "✅ Server started successfully"
    kill $SERVER_PID
else
    echo "❌ Server failed to start"
    exit 1
fi

# Summary
echo ""
echo "=============================================="
echo "✅ Setup completed successfully!"
echo ""
echo "📚 Next steps:"
echo "  1. Update .env with your configuration"
echo "  2. Run 'npm run dev' to start development server"
echo "  3. Run examples: 'npx ts-node src/examples/01-event-loop.ts'"
echo "  4. Read documentation in docs/ folder"
echo ""
echo "🎯 Quick commands:"
echo "  npm run dev      - Start development server"
echo "  npm run build    - Build TypeScript"
echo "  npm start        - Start production server"
echo "  npm test         - Run tests"
echo ""
echo "📖 Documentation:"
echo "  README.md        - Main documentation"
echo "  QUICK-START.md   - Quick start guide"
echo "  docs/            - Detailed guides"
echo ""
echo "Happy coding! 🎉"
echo "=============================================="
