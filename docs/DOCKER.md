# Docker Setup Guide

## Overview

This project is fully containerized using Docker and Docker Compose for both development and production environments. The setup includes:

- **Backend**: FastAPI application running on Python 3.11-slim
- **Frontend**: React + Vite application served with Nginx
- **Multi-stage builds**: Optimized production images
- **Development support**: Hot reload and volume mounting

## Prerequisites

- Docker (v20.10+)
- Docker Compose (v2.0+)
- Environment variables configured (see `.env.example`)

## Quick Start

### 1. Environment Setup

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your API keys
vim .env
```

Required environment variables:
- `E2B_API_KEY` - Your E2B sandbox API key
- `GEMINI_API_KEY` - Your Google Gemini API key

### 2. Development Mode

```bash
# Start all services with hot reload (uses default docker-compose.yml)
docker compose up --build

# Or run in detached mode
docker compose up -d --build

# Explicitly specify development environment
docker compose --env-file .env.dev up --build
```

**Development features:**
- ✅ Hot reload for both backend and frontend
- ✅ Source code volume mounting
- ✅ Development server configurations
- ✅ Live API documentation at http://localhost:8000/docs

**Access URLs:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### 3. Production Mode

```bash
# Build and start production services (explicit multi-file approach)
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build

# With production environment file
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up --build

# Run in detached mode for production
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

**Production features:**
- ✅ Optimized multi-stage builds
- ✅ Nginx serving static assets
- ✅ Non-root user security
- ✅ Health checks enabled
- ✅ Gzip compression
- ✅ Security headers

## Docker Architecture

### Backend (FastAPI)

**Dockerfile highlights:**
- Base: `python:3.11-slim` for security and size
- Non-root user: `appuser` for security
- Layer caching: Dependencies installed before code copy
- Health check: Endpoint monitoring
- Production command: `fastapi run` with proper configuration

**Security features:**
- Non-root container execution
- Minimal base image (slim)
- Proper signal handling (exec form)
- Environment-based configuration

### Frontend (React + Vite)

**Multi-stage build:**
1. **Build stage**: Node.js 18 Alpine for building assets
2. **Production stage**: Nginx 1.25 Alpine for serving

**Nginx configuration:**
- SPA routing support (`try_files`)
- Gzip compression enabled
- Security headers included
- Static asset caching
- API proxy to backend

## Service Communication

Services communicate through a dedicated Docker network:

```yaml
networks:
  app-network:
    driver: bridge
    name: e2b-demo-network
```

**Internal communication:**
- Frontend → Backend: `http://backend:8000`
- Health checks: Internal container ports
- External access: Mapped to host ports

## Available Commands

### Development Commands

```bash
# Start development environment
docker compose up

# Rebuild specific service
docker compose build backend
docker compose build frontend

# View logs
docker compose logs backend
docker compose logs frontend
docker compose logs -f  # Follow logs

# Execute commands in containers
docker compose exec backend bash
docker compose exec frontend sh
```

### Production Commands

```bash
# Production build and start
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d

# Scale services (production)
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --scale backend=3

# Health check status
docker compose ps
```

### Maintenance Commands

```bash
# Stop all services
docker compose down

# Remove volumes and networks
docker compose down -v --remove-orphans

# Clean up images
docker system prune -a

# Update and rebuild
docker compose pull
docker compose up --build
```

## Health Checks

Both services include health checks for monitoring:

**Backend health check:**
- Endpoint: `http://localhost:8000/`
- Interval: 30s
- Timeout: 10s
- Retries: 3

**Frontend health check:**
- Endpoint: `http://localhost:3000/health`
- Interval: 30s
- Timeout: 10s
- Retries: 3

## Troubleshooting

### Common Issues

**1. Port already in use:**
```bash
# Check what's using the port
lsof -i :8000
lsof -i :3000

# Stop conflicting services
docker-compose down
```

**2. Environment variables not loaded:**
```bash
# Verify .env file exists
ls -la .env

# Check environment in container
docker compose exec backend env | grep API_KEY
```

**3. Build failures:**
```bash
# Clean build (no cache)
docker compose build --no-cache

# Remove old images
docker system prune -a
```

**4. Permission issues:**
```bash
# Check container user
docker compose exec backend whoami
docker compose exec frontend whoami
```

### Debugging

**Backend debugging:**
```bash
# Access backend container
docker compose exec backend bash

# Check FastAPI logs
docker compose logs backend

# Test API directly
curl http://localhost:8000/
```

**Frontend debugging:**
```bash
# Access frontend container
docker compose exec frontend sh

# Check Nginx logs
docker compose exec frontend cat /var/log/nginx/access.log
docker compose exec frontend cat /var/log/nginx/error.log
```

## Performance Optimization

### Build Optimization
- Multi-stage builds reduce final image size
- `.dockerignore` files exclude unnecessary files
- Dependency caching through proper layer ordering

### Runtime Optimization
- Nginx gzip compression for frontend assets
- Static asset caching headers
- Health checks for service monitoring
- Non-root users for security

### Resource Management
```bash
# Monitor resource usage
docker stats

# Limit resources (add to docker-compose.yml or docker-compose.prod.yml)
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

## Security Best Practices

✅ **Non-root users** in all containers
✅ **Minimal base images** (Alpine, slim)
✅ **Environment variables** for secrets (never in images)
✅ **Security headers** in Nginx configuration
✅ **Network isolation** through dedicated networks
✅ **Health checks** for service monitoring
✅ **Read-only filesystem** where possible

## Production Deployment

For production deployment:

1. **Set production environment variables**
2. **Use Docker Compose production override**
3. **Configure reverse proxy** (Traefik, Nginx)
4. **Set up SSL certificates**
5. **Configure logging and monitoring**
6. **Implement backup strategies**

See deployment documentation for platform-specific instructions.

---

## ✅ MODERNIZED - 2025 Best Practices Implemented

### **Modernization Complete** 

All 2025 Docker Compose best practices have been successfully implemented:

#### **✅ Changes Made:**
1. **✅ Removed legacy override file** - Deleted `docker-compose.override.yml`
2. **✅ Created explicit production file** - Added `docker-compose.prod.yml`
3. **✅ Removed obsolete version fields** - Updated all compose files
4. **✅ Added environment-specific files** - Created `.env.dev` and `.env.prod`
5. **✅ Fixed frontend build issues** - Updated Dockerfile npm handling
6. **✅ Updated documentation** - Modern `docker compose` syntax throughout

### **✅ Current File Structure (Modern 2025)**
```
docker-compose.yml          # Development configuration (default)
docker-compose.prod.yml     # Production configuration (explicit)
.env.dev                    # Development environment variables  
.env.prod                   # Production environment variables
```

### **✅ Modern Commands**
```bash
# Development (default - uses docker-compose.yml)
docker compose up

# Development with explicit env file
docker compose --env-file .env.dev up

# Production (explicit multi-file approach)
docker compose -f docker-compose.yml -f docker-compose.prod.yml up

# Production with env file
docker compose --env-file .env.prod -f docker-compose.yml -f docker-compose.prod.yml up
```

### **✅ Benefits Achieved:**
✅ **Explicit control** - Clear separation of dev vs prod configurations  
✅ **Modern standards** - Following 2025 Docker Compose best practices  
✅ **Simpler debugging** - No mysterious override behavior  
✅ **Better maintainability** - Clear file purposes and responsibilities  
✅ **Team-friendly** - Easy to understand which file does what  
✅ **Fixed build errors** - Proper frontend dependency handling for both scenarios

### **✅ Configuration Details:**

#### **Development Setup:**
- Volume mounts for hot reload
- Development command overrides
- Local environment variables
- Debug-friendly configurations

#### **Production Setup:**
- Optimized multi-stage builds
- Security hardening (non-root users)
- Health checks enabled
- Internal container networking
- Production environment variables

**Implementation completed following:**  
- [Docker Compose Production Guide](https://docs.docker.com/compose/how-tos/production/)
- [Modern Docker Best Practices 2025](https://talent500.com/blog/modern-docker-best-practices-2025/)  
- [Docker Compose Multiple Files](https://stackoverflow.com/questions/62871280/should-i-have-multiple-docker-compose-files)