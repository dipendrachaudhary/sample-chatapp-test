# Chat App Docker Commands

.PHONY: help dev prod build clean logs shell test

# Default target
help:
	@echo "Available commands:"
	@echo "  make dev     - Start development environment"
	@echo "  make prod    - Start production environment"
	@echo "  make build   - Build all Docker images"
	@echo "  make clean   - Stop and remove all containers and volumes"
	@echo "  make logs    - Show logs from all services"
	@echo "  make shell   - Open shell in backend container"
	@echo "  make test    - Run tests"
	@echo "  make restart - Restart all services"

# Development environment
dev:
	@echo "Starting development environment..."
	docker-compose -f docker-compose.dev.yml up --build

# Production environment
prod:
	@echo "Starting production environment..."
	docker-compose up --build -d

# Build all images
build:
	@echo "Building all Docker images..."
	docker-compose build
	docker-compose -f docker-compose.dev.yml build

# Clean up everything
clean:
	@echo "Cleaning up containers and volumes..."
	docker-compose down -v --remove-orphans
	docker-compose -f docker-compose.dev.yml down -v --remove-orphans
	docker system prune -f

# Show logs
logs:
	docker-compose logs -f

# Open shell in backend container
shell:
	docker-compose exec backend sh

# Run tests (when implemented)
test:
	@echo "Running tests..."
	docker-compose -f docker-compose.dev.yml exec backend npm test

# Restart services
restart:
	docker-compose restart
	docker-compose -f docker-compose.dev.yml restart

# Database shell
db-shell:
	docker-compose exec postgres psql -U chatapp_user -d chatapp

# Stop services
stop:
	docker-compose stop
	docker-compose -f docker-compose.dev.yml stop