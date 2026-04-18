FROM node:18-alpine

# Tạo thư mục app
WORKDIR /app

# Copy package files trước để cache layer
COPY package*.json ./

# Cài dependencies
RUN npm ci --only=production

# Copy source code
COPY src/ ./src/

# Tạo thư mục logs
RUN mkdir -p logs

# Expose port
EXPOSE 3000

# Chạy server
CMD ["node", "src/server.js"]