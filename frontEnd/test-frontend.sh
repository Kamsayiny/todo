#!/bin/bash

# Frontend Test Suite
echo "🧪 Running Frontend Test Suite..."

# Colors
GREEN='\033[0;32m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

# Install dependencies
print_status "Installing dependencies..."
npm install

# Run unit tests with coverage
print_status "Running Unit Tests with Coverage..."
npm test -- --coverage --watchAll=false

# Run E2E tests (if services are running)
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    print_status "Running E2E Tests..."
    npx playwright install --with-deps
    npm run test:e2e
else
    print_status "⚠️  Skipping E2E tests (services not running)"
    print_status "   Run 'docker-compose up' first to enable E2E tests"
fi

print_status "✅ Frontend tests completed!"
print_status "📊 Coverage report: coverage/lcov-report/index.html"