FROM node:24-alpine 

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

ARG VITE_AUTH0_DOMAIN
ARG VITE_AUTH0_CLIENT_ID
ENV VITE_AUTH0_DOMAIN=$VITE_AUTH0_DOMAIN
ENV VITE_AUTH0_CLIENT_ID=$VITE_AUTH0_CLIENT_ID

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host"]
