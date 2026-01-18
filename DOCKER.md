# Docker Setup Guide

This guide explains how to run the Chat App using Docker and Docker Compose.

## Prerequisites

- Docker (v20.10 or higher)
- Docker Compose (v2.0 or higher)

## Quick Start

### Development Environment

```bash
# Start all services in development mode
make dev

# Or manually:
docker-compose -f docker-compose.dev.yml up --build
```

### Production Environment

```bash
# Start all services in production mode
make prod

# Or manually:
docker-compose up --build -d
```

## Available Commands

```bash
make help      # Show all available commands
make dev       # Start development environment
make prod      # Start production environment
make build     # Build all Docker images
make clean     # Clean up containers and volumes
make logs      # Show logs from all services
make shell     # Open shell in backend container
make db-shell  # Open PostgreSQL shell
make restart   # Restart all services
make stop      # Stop all services
```

## Services

The Docker setup includes three main services:

### 1. PostgreSQL Database
- **Container**: `chatapp-postgres`
- **Port**: `5432`
- **Database**: `chatapp`
- **User**: `chatapp_user`
- **Password**: `chatapp123`

### 2. Backend API
- **Container**: `chatapp-backend`
- **Port**: `3000`
- **Framework**: Node.js + Express
- **Environment**: Development or Production

### 3. Frontend
- **Container**: `chatapp-frontend`
- **Port**: `5173` (dev) / `80` (prod)
- **Framework**: React + Vite
- **Server**: Vite dev server (dev) / Nginx (prod)

## Development vs Production

### Development Mode
- Hot reloading enabled
- Source code mounted as volumes
- Development dependencies included
- Detailed logging
- Vite dev server for frontend

### Production Mode
- Optimized builds
- No source code mounting
- Production-only dependencies
- Nginx serving static files
- Health checks enabled

## Environment Variables

### Backend
```env
DATABASE_URL=postgresql://chatapp_user:chatapp123@postgres:5432/chatapp
JWT_SECRET=your-super-secret-jwt-key
PORT=3000
NODE_ENV=development|production
FRONTEND_URL=http://localhost:5173
```

### Frontend
```env
VITE_API_URL=http://localhost:3000
```

## Volumes

- `postgres_data` / `postgres_dev_data`: PostgreSQL data persistence
- Source code volumes (development only): Live code reloading

## Networks

- `chatapp-network`: Internal network for service communication

## Accessing the Application

### Development
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- Database: localhost:5432

### Production
- Frontend: http://localhost (port 80)
- Backend API: http://localhost:3000
- Database: localhost:5432

## Useful Docker Commands

### View running containers
```bash
docker ps
```

### View logs for specific service
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f postgres
```

### Execute commands in containers
```bash
# Backend shell
docker-compose exec backend sh

# Database shell
docker-compose exec postgres psql -U chatapp_user -d chatapp

# Run npm commands in backend
docker-compose exec backend npm install new-package
```

### Rebuild specific service
```bash
docker-compose build backend
docker-compose up -d backend
```

## Troubleshooting

### Port conflicts
If ports 3000 or 5173 are already in use:
```bash
# Check what's using the port
lsof -i :3000
lsof -i :5173

# Kill the process or change ports in docker-compose.yml
```

### Database connection issues
```bash
# Check if PostgreSQL is running
docker-compose ps postgres

# View database logs
docker-compose logs postgres

# Connect to database manually
docker-compose exec postgres psql -U chatapp_user -d chatapp
```

### Frontend not loading
```bash
# Check if backend is accessible
curl http://localhost:3000/health

# Rebuild frontend
docker-compose build frontend
docker-compose up -d frontend
```

### Clean slate restart
```bash
# Stop everything and clean up
make clean

# Start fresh
make dev
```

## Production Deployment

For production deployment:

1. **Update environment variables**:
   - Change JWT_SECRET to a secure random string
   - Update database credentials
   - Set NODE_ENV=production

2. **Use production compose file**:
   ```bash
   docker-compose up -d
   ```

3. **Set up reverse proxy** (optional):
   - Use Nginx or Traefik for SSL termination
   - Configure domain routing

4. **Monitor services**:
   ```bash
   docker-compose logs -f
   ```

## Security Notes

- Change default database password in production
- Use secure JWT secrets
- Consider using Docker secrets for sensitive data
- Enable SSL/HTTPS in production
- Regularly update base images for security patches