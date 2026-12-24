FROM node:20-alpine
WORKDIR /app
COPY package.json ./
COPY bin ./bin
COPY server.json ./
USER node
CMD ["node", "bin/pslscore-mcp.js"]
