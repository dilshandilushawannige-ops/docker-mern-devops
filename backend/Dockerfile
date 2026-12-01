
# Step 1: Select the base image
FROM node:22-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package files
COPY package*.json ./

# Step 4: Install dependencies
RUN npm ci

# Step 5: Copy application source code
COPY . .

# Step 6: Document the application port
EXPOSE 5000

# Step 7: Start the application
CMD ["npm", "start"]
