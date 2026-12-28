# Plot map: static page with password-encrypted data (map/), no database.
# The previous React + Express + PostGIS app is still in client/ and server/; its Dockerfile is in git history (51e6f19).
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY map/ ./
USER node
EXPOSE 8080
CMD ["node", "server.js"]
