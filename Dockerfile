# Plot map (map/): static page plus a small API. Data in the repo is encrypted; edits go to the map-data branch. No database.
# The previous React + Express + PostGIS app is still in client/ and server/; its Dockerfile is in git history (51e6f19).
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=8080
COPY map/ ./
USER node
EXPOSE 8080
CMD ["node", "server.js"]
