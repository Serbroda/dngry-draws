# Stufe 1: statische Seite bauen
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Öffentliche Adresse der Seite (für Sitemap, RSS, Canonical-Links)
ARG SITE_URL=http://localhost:8080
# Unterpfad, falls die Seite nicht im Wurzelverzeichnis liegt
ARG BASE_PATH=/
ENV SITE_URL=$SITE_URL BASE_PATH=$BASE_PATH
RUN npm run build

# Stufe 2: mit nginx ausliefern
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
