#!/bin/bash

# Backend Test Suite
echo "🧪 Running Backend Test Suite..."

# Colors
GREEN='\033[0;32m'
NC='\033[0m'

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

# Run unit tests
print_status "Running Unit Tests..."
./mvnw test -Dtest="**/*Test" -Dspring.profiles.active=test

# Run integration tests
print_status "Running Integration Tests..."
./mvnw test -Dtest="**/*IntegrationTest" -Dspring.profiles.active=test

# Generate coverage report
print_status "Generating Coverage Report..."
./mvnw jacoco:report

print_status "✅ Backend tests completed!"
print_status "📊 Coverage report: target/site/jacoco/index.html"