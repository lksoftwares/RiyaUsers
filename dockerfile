# Use official Node image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Copy package files first (better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of project files
COPY . .

# Expose port (change if your app uses different)
EXPOSE 8787

ENV IS_DOCKER=true

CMD ["npm", "run", "start:prod"]
# Start app
# CMD ["npm", "start"]