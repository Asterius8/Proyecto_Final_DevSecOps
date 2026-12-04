FROM node:20-alpine

WORKDIR /app

# bcrypt es un módulo nativo (usa node-gyp) y Alpine usa musl en vez de glibc,
# así que necesita estas herramientas para compilarse correctamente durante el npm install
RUN apk add --no-cache python3 make g++

COPY package*.json ./
RUN npm install --omit=dev

# Copiamos solo el código de la aplicación, nada más
COPY app.js ./
COPY config ./config
COPY controllers ./controllers
COPY models ./models
COPY routes ./routes

# Ejecutamos la aplicación con un usuario sin privilegios de administrador
USER node

EXPOSE 3000

CMD ["node", "app.js"]