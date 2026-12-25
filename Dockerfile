# build stage
FROM node:26.14.0 AS build-stage
WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=secret,id=npmrc,target=/root/.npmrc \
    npm ci

COPY . .
RUN npm run build


# production stage
FROM nginx:stable-alpine AS production-stage
COPY --from=build-stage /app/dist/. /usr/share/nginx/html
EXPOSE 80
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]
