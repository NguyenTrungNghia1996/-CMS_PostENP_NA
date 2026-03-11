# Stage 1: Build the Angular application
FROM node:14 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
# RUN npx ng build --configuration production
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/postenp /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
