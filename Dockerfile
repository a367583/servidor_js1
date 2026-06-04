FROM node:22-alpine

WORKDIR /app

COPY index.html .
COPY 04-servidor-asincrono.js .

EXPOSE 3002

CMD ["node", "04-servidor-asincrono.js"]
