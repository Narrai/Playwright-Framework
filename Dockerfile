# Microsoft official Playwright base image
FROM mcr.microsoft.com/playwright:v1.65.2-noble

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy entire project
COPY . .

# Create output directories for reports and test artifacts
RUN mkdir -p /app/reports /app/custom-reports /app/allure-results /app/allure-report /app/test-results

# Enable CI mode = Playwright config uses this to adjust retires, workers, headless
ENV CI=true

# Point to the Playwright browsers bundled in the base image
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

# Make the entrypoint script executable
RUN chmod +x /app/docker-entrypoint.sh

#  Use the entrypoint so the suite name argument is handled automatically
ENTRYPOINT ["/app/docker-entrypoint.sh"]

# Run Playwright tests
CMD ["all"]