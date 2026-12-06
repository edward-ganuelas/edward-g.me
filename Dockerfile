# build stage
FROM node:26.14.0 as build-stage
WORKDIR /
RUN npm install -g yarn
COPY . .

RUN yarn \
    && yarn build


# production stage
FROM nginx:stable-alpine as production-stage
COPY --from=build-stage /dist/. /usr/share/nginx/html
EXPOSE 80
EXPOSE 443
CMD ["nginx", "-g", "daemon off;"]
