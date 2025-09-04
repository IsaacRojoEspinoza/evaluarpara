# Usar una imagen base de Node.js
FROM node:20-alpine AS base

# Establecer directorio de trabajo
WORKDIR /app

# Instalar dependencias
COPY package.json yarn.lock* ./
RUN yarn --frozen-lockfile

# Copiar el resto del código
COPY . .

# Construir la aplicación
RUN yarn build

# Configurar el entorno de producción
ENV NODE_ENV=production

# Exponer el puerto
EXPOSE 3000

# Comando para iniciar la aplicación
CMD ["yarn", "start"]