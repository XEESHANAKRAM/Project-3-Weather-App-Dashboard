# Use newer Node.js version compatible with Angular
FROM node:22.12-alpine AS build

WORKDIR /app
COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Serve with NGINX
FROM nginx:alpine
COPY --from=0 /app/dist/ /usr/share/nginx/html


