# Todo Application - Testing Documentation

This document provides comprehensive information about the testing strategy and implementation for the Todo Application.

## 🧪 Testing Strategy

The application implements a multi-layered testing approach:

1. **Unit Tests** - Test individual components and functions in isolation
2. **Integration Tests** - Test component interactions and database operations
3. **End-to-End Tests** - Test complete user workflows across the entire application
4. **Code Coverage** - Ensure comprehensive test coverage with reporting

## 🏗️ Test Architecture

### Backend Testing (Java/Spring Boot)

#### Unit Tests
- **Location**: `backend/src/test/java/com/todo/`
- **Framework**: JUnit 5, Mockito, AssertJ
- **Coverage**: Service layer, Controller layer, Repository layer

**Key Test Files:**
- `TaskServiceTest.java` - Service layer unit tests
- `TaskControllerTest.java` - Controller layer tests with MockMvc
- `TaskRepositoryTest.java` - Repository layer tests with @DataJpaTest

#### Integration Tests
- **Location**: `backend/src/test/java/com/todo/integration/`
- **Framework**: Spring Boot Test, H2 Database
- **Coverage**: Full application context with database persistence

**Key Test Files:**
- `TaskIntegrationTest.java` - Full stack integration tests

#### Test Configuration
- **Test Database**: H2 in-memory database
- **Test Profile**: `application-test.properties`
- **Coverage Tool**: JaCoCo Maven Plugin

### Frontend Testing (React/TypeScript)

#### Unit Tests
- **Location**: `frontEnd/src/`
- **Framework**: Jest, React Testing Library
- **Coverage**: Components, Services, Utilities

**Key Test Files:**
- `TaskCard.test.tsx` - TaskCard component tests
- `TaskForm.test.tsx` - TaskForm component tests
- `taskService.test.ts` - API service tests
- `App.test.tsx` - Main application integration tests

#### End-to-End Tests
- **Location**: `frontEnd/e2e/`
- **Framework**: Playwright
- **Coverage**: Complete user workflows

**Key Test Files:**
- `todo.spec.ts` - Full application E2E tests

## 🚀 Running Tests

### Quick Start - All Tests
```bash
# Run complete test suite
./test-all.sh
```

### Backend Tests Only
```bash
cd backend
./test-backend.sh

# Or manually:
./mvnw test                    # All tests
./mvnw test -Dtest="**/*Test"  # Unit tests only
./mvnw test -Dtest="**/*IntegrationTest"  # Integration tests only
./mvnw jacoco:report           # Generate coverage report
```

### Frontend Tests Only
```bash
cd frontEnd
./test-frontend.sh

# Or manually:
npm test                       # Unit tests (interactive)
npm test -- --coverage --watchAll=false  # Unit tests with coverage
npm run test:e2e              # E2E tests
npm run test:e2e:ui           # E2E tests with UI
```

### Individual Test Categories

#### Backend Unit Tests
```bash
cd backend
./mvnw test -Dtest="TaskServiceTest"
./mvnw test -Dtest="TaskControllerTest"
./mvnw test -Dtest="TaskRepositoryTest"
```

#### Backend Integration Tests
```bash
cd backend
./mvnw test -Dtest="TaskIntegrationTest"
```

#### Frontend Component Tests
```bash
cd frontEnd
npm test TaskCard.test.tsx
npm test TaskForm.test.tsx
npm test taskService.test.ts
```

#### End-to-End Tests
```bash
cd frontEnd
# Ensure services are running first
docker-compose up -d
npm run test:e2e
```

## 📊 Test Coverage Reports

### Backend Coverage (JaCoCo)
- **Location**: `backend/target/site/jacoco/index.html`
- **Metrics**: Line coverage, Branch coverage, Method coverage
- **Threshold**: Aim for >80% coverage

### Frontend Coverage (Jest)
- **Location**: `frontEnd/coverage/lcov-report/index.html`
- **Metrics**: Statements, Branches, Functions, Lines
- **Threshold**: Aim for >80% coverage

### E2E Test Reports (Playwright)
- **Location**: `frontEnd/playwright-report/index.html`
- **Content**: Test results, Screenshots, Videos, Traces

## 🧩 Test Structure

### Backend Test Structure
```
backend/src/test/java/com/todo/
├── controller/
│   └── TaskControllerTest.java      # Controller layer tests
├── service/
│   └── TaskServiceTest.java         # Service layer tests
├── repository/
│   └── TaskRepositoryTest.java      # Repository layer tests
├── integration/
│   └── TaskIntegrationTest.java     # Integration tests
└── resources/
    └── application-test.properties  # Test configuration
```

### Frontend Test Structure
```
frontEnd/
├── src/
│   ├── components/
│   │   ├── TaskCard.test.tsx        # Component tests
│   │   └── TaskForm.test.tsx        # Component tests
│   ├── services/
│   │   └── taskService.test.ts      # Service tests
│   └── App.test.tsx                 # App integration tests
├── e2e/
│   └── todo.spec.ts                 # E2E tests
└── playwright.config.ts             # E2E configuration
```

## 🎯 Test Coverage Goals

### Backend Coverage Targets
- **Service Layer**: >95% (Business logic)
- **Controller Layer**: >90% (API endpoints)
- **Repository Layer**: >85% (Data access)
- **Integration Tests**: >80% (Full workflows)

### Frontend Coverage Targets
- **Components**: >90% (UI components)
- **Services**: >95% (API interactions)
- **Integration**: >85% (Component interactions)
- **E2E**: 100% (Critical user paths)

## 🔧 Test Configuration

### Backend Test Dependencies
```xml
<!-- JUnit 5 & Mockito (included in spring-boot-starter-test) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-test</artifactId>
    <scope>test</scope>
</dependency>

<!-- H2 Database for testing -->
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>test</scope>
</dependency>

<!-- Testcontainers for integration testing -->
<dependency>
    <groupId>org.testcontainers</groupId>
    <artifactId>junit-jupiter</artifactId>
    <scope>test</scope>
</dependency>
```

### Frontend Test Dependencies
```json
{
  "devDependencies": {
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.0",
    "@testing-library/user-event": "^13.5.0",
    "@playwright/test": "^1.40.0"
  }
}
```

## 🚨 Continuous Integration

### Test Pipeline
1. **Lint & Format Check**
2. **Backend Unit Tests**
3. **Backend Integration Tests**
4. **Frontend Unit Tests**
5. **Build Application**
6. **End-to-End Tests**
7. **Coverage Report Generation**
8. **Test Report Publishing**

### CI Configuration Example
```yaml
# .github/workflows/test.yml
name: Test Suite
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Test Suite
        run: ./test-all.sh
      - name: Upload Coverage Reports
        uses: codecov/codecov-action@v3
```

## 🐛 Debugging Tests

### Backend Test Debugging
```bash
# Run tests with debug output
./mvnw test -Dtest="TaskServiceTest" -Dspring.profiles.active=test -X

# Run specific test method
./mvnw test -Dtest="TaskServiceTest#createTask_ShouldCreateAndReturnTask"
```

### Frontend Test Debugging
```bash
# Run tests in debug mode
npm test -- --verbose

# Run specific test file
npm test TaskCard.test.tsx

# Run E2E tests in headed mode
npx playwright test --headed
```

## 📝 Writing New Tests

### Backend Test Guidelines
1. Use descriptive test method names: `methodName_ShouldExpectedBehavior_WhenCondition`
2. Follow AAA pattern: Arrange, Act, Assert
3. Mock external dependencies
4. Use AssertJ for fluent assertions
5. Test both happy path and error scenarios

### Frontend Test Guidelines
1. Test user interactions, not implementation details
2. Use React Testing Library queries by accessibility
3. Mock external API calls
4. Test component behavior, not internal state
5. Write E2E tests for critical user journeys

## 🎉 Best Practices

1. **Test Isolation**: Each test should be independent
2. **Fast Execution**: Unit tests should run quickly
3. **Reliable**: Tests should be deterministic
4. **Maintainable**: Tests should be easy to understand and modify
5. **Comprehensive**: Cover edge cases and error scenarios
6. **Documentation**: Use descriptive test names and comments

## 📞 Support

For questions about testing:
1. Check existing test examples
2. Review testing documentation
3. Run `./test-all.sh --help` for script options
4. Check test coverage reports for gaps