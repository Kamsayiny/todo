#!/bin/bash

# Todo Application - Comprehensive Test Suite
# This script runs all tests: backend unit tests, integration tests, frontend tests, and e2e tests

set -e

echo "🚀 Starting comprehensive test suite for Todo Application..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker and try again."
    exit 1
fi

print_status "Docker is running ✓"

# Backend Tests
print_status "Running Backend Tests..."
cd backend

print_status "1. Running Backend Unit Tests..."
./mvnw test -Dtest="**/*Test"

print_status "2. Running Backend Integration Tests..."
./mvnw test -Dtest="**/*IntegrationTest"

print_status "3. Generating Code Coverage Report..."
./mvnw jacoco:report

print_status "Backend tests completed ✓"
cd ..

# Frontend Tests
print_status "Running Frontend Tests..."
cd frontEnd

print_status "4. Installing Frontend Dependencies..."
npm install

print_status "5. Running Frontend Unit Tests..."
npm test -- --coverage --watchAll=false

print_status "Frontend tests completed ✓"

# Start services for E2E tests
print_status "Starting services for E2E tests..."
docker-compose up -d

# Wait for services to be ready
print_status "Waiting for services to be ready..."
sleep 30

# Check if backend is ready
print_status "Checking backend health..."
for i in {1..30}; do
    if curl -f http://localhost:8080/actuator/health > /dev/null 2>&1; then
        print_status "Backend is ready ✓"
        break
    fi
    if [ $i -eq 30 ]; then
        print_error "Backend failed to start"
        docker-compose logs backend
        exit 1
    fi
    sleep 2
done

# Check if frontend is ready
print_status "Checking frontend health..."
for i in {1..30}; do
    if curl -f http://localhost:3000 > /dev/null 2>&1; then
        print_status "Frontend is ready ✓"
        break
    fi
    if [ $i -eq 30 ]; then
        print_error "Frontend failed to start"
        docker-compose logs frontend
        exit 1
    fi
    sleep 2
done

# Run E2E Tests
print_status "6. Installing Playwright..."
npx playwright install

print_status "7. Running End-to-End Tests..."
npm run test:e2e

print_status "E2E tests completed ✓"

# Cleanup
print_status "Cleaning up..."
docker-compose down

cd ..

print_status "🎉 All tests completed successfully!"
print_status ""
print_status "📊 Test Reports:"
print_status "  - Backend Coverage: backend/target/site/jacoco/index.html"
print_status "  - Frontend Coverage: frontEnd/coverage/lcov-report/index.html"
print_status "  - E2E Test Report: frontEnd/playwright-report/index.html"