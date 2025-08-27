# Stage 1: Build stage
FROM node:18-alpine AS build

# Set work directory
WORKDIR /app

# Copy package files for dependency installation (better caching)
COPY package*.json ./

# Install dependencies - handle both npm and package-lock scenarios
RUN if [ -f package-lock.json ]; then npm ci --only=production --silent; else npm install --silent; fi

# Copy source code
COPY . .

# Build the application for production
RUN npm run build

# Stage 2: Production stage with Nginx
FROM nginx:1.25-alpine

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs \
    && adduser -S nextjs -u 1001

# Copy built application from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Create custom nginx configuration for SPA routing
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf

# Change ownership to non-root user
RUN chown -R nextjs:nodejs /usr/share/nginx/html \
    && chown -R nextjs:nodejs /var/cache/nginx \
    && chown -R nextjs:nodejs /var/log/nginx \
    && chown -R nextjs:nodejs /etc/nginx/conf.d

# Create nginx pid directory with proper permissions
RUN mkdir -p /var/run/nginx \
    && chown -R nextjs:nodejs /var/run/nginx

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000 || exit 1

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]