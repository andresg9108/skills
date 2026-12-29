FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . .
EXPOSE 4321
CMD ["./node_modules/.bin/astro", "dev", "--host", "0.0.0.0"]
