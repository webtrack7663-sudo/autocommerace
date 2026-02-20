#!/bin/bash

# Cars4everybody - Setup Script

echo "🚗 Cars4everybody Setup Script"
echo "============================="

# Backend setup
echo ""
echo "Setting up FastAPI Backend..."
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" ]]; then
    source venv/Scripts/activate
else
    source venv/bin/activate
fi

# Install dependencies
pip install -r requirements.txt

# Copy .env file if it doesn't exist
if [ ! -f .env ]; then
    cp .env.example .env
    echo "✓ Created .env file. Please update with your settings."
fi

cd ..

# Frontend setup
echo ""
echo "Setting up React Frontend..."
cd frontend

# Install dependencies
npm install

cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start development:"
echo "  Backend:  cd backend && python main.py"
echo "  Frontend: cd frontend && npm run dev"
