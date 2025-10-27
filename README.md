# Todo Application

A full-stack todo application with comprehensive testing suite, built with Spring Boot, React, and PostgreSQL.

## 🏗️ Architecture

The application consists of three main components:

- **Database**: PostgreSQL for data persistence
- **Backend API**: Spring Boot REST API
- **Frontend UI**: React SPA with TypeScript

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Java 17+ (for local development)
- Node.js 16+ (for local development)

### Running the Application
```bash
# Start all services
docker-compose up

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8080
# Database Admin: http://localhost:5050 (admin@admin.com / admin)
```

### Running Tests
```bash
# Run complete test suite
./test-all.sh

# Run backend tests only
cd backend && ./test-backend.sh

# Run frontend tests only
cd frontEnd && ./test-frontend.sh
```

## 🧪 Testing

This application includes comprehensive testing at multiple levels:

### Test Coverage
- **Backend**: Unit tests, Integration tests, Repository tests
- **Frontend**: Component tests, Service tests, Integration tests
- **End-to-End**: Full user workflow testing with Playwright

### Test Reports
After running tests, view coverage reports:
- Backend Coverage: `backend/target/site/jacoco/index.html`
- Frontend Coverage: `frontEnd/coverage/lcov-report/index.html`
- E2E Test Report: `frontEnd/playwright-report/index.html`

For detailed testing information, see [TESTING.md](TESTING.md).

## 📋 Features

- ✅ Create new todo tasks with title and description
- ✅ View the 5 most recent incomplete tasks
- ✅ Mark tasks as completed (removes from view)
- ✅ Responsive web interface
- ✅ REST API with proper error handling
- ✅ Database persistence with PostgreSQL
- ✅ Comprehensive test suite (Unit, Integration, E2E)
- ✅ Code coverage reporting
- ✅ Docker containerization

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.5.6
- **Language**: Java 17
- **Database**: PostgreSQL 15
- **ORM**: Spring Data JPA
- **Testing**: JUnit 5, Mockito, Testcontainers
- **Build Tool**: Maven
- **Coverage**: JaCoCo

### Frontend
- **Framework**: React 19
- **Language**: TypeScript
- **Testing**: Jest, React Testing Library, Playwright
- **Build Tool**: Create React App
- **Styling**: CSS

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database Admin**: pgAdmin 4

## 📊 API Endpoints

### Tasks API
- `GET /api/tasks` - Get the 5 most recent incomplete tasks
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}/toggle` - Toggle task completion status
- `DELETE /api/tasks/{id}` - Delete a task

### Example API Usage
```bash
# Get tasks
curl http://localhost:8080/api/tasks

# Create task
curl -X POST http://localhost:8080/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"New Task","description":"Task description"}'

# Toggle task completion
curl -X PUT http://localhost:8080/api/tasks/1/toggle
```

## 🗄️ Database Schema

### Task Table
```sql
CREATE TABLE tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);
```

## 🧩 Project Structure

```
todo/
├── backend/                 # Spring Boot API
│   ├── src/main/java/      # Application source
│   ├── src/test/java/      # Test source
│   ├── Dockerfile          # Backend container
│   └── pom.xml            # Maven configuration
├── frontEnd/               # React application
│   ├── src/               # Application source
│   ├── e2e/               # E2E tests
│   ├── Dockerfile         # Frontend container
│   └── package.json       # NPM configuration
├── docker-compose.yml     # Multi-container setup
├── test-all.sh           # Complete test suite
└── TESTING.md            # Testing documentation
```

## 🔧 Development

### Backend Development
```bash
cd backend
./mvnw spring-boot:run
```

### Frontend Development
```bash
cd frontEnd
npm install
npm start
```

### Database Access
- **Connection**: localhost:5432
- **Database**: todo_db
- **Username**: postgres
- **Password**: password

## 📈 Test Metrics

The application maintains high test coverage:

### Backend Coverage Targets
- Service Layer: >95%
- Controller Layer: >90%
- Repository Layer: >85%
- Integration Tests: >80%

### Frontend Coverage Targets
- Components: >90%
- Services: >95%
- Integration: >85%
- E2E: 100% critical paths

## 🚀 Deployment

### Production Build
```bash
# Build all services
docker-compose -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables
- `SPRING_DATASOURCE_URL`: Database connection URL
- `SPRING_DATASOURCE_USERNAME`: Database username
- `SPRING_DATASOURCE_PASSWORD`: Database password

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Ensure all tests pass: `./test-all.sh`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**Tests failing?**
```bash
# Clean and rebuild
cd backend && ./mvnw clean install
cd frontEnd && rm -rf node_modules && npm install
```

**Services not starting?**
```bash
# Check Docker status
docker-compose ps
docker-compose logs [service-name]
```

**Database connection issues?**
```bash
# Reset database
docker-compose down -v
docker-compose up -d postgres
```

For more detailed troubleshooting, see [TESTING.md](TESTING.md).