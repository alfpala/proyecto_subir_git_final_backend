// Module: api/src/app.js
// Module: api/src/app.js

// Section: Main
/**
 * Main module entry for this file.
 */



import express from "express";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes      from "./routes/authRoutes.js";
import adminRoutes     from "./routes/adminRoutes.js";
import categoryRoutes  from "./routes/categoryRoutes.js";
import productRoutes   from "./routes/productRoutes.js";
import cartRoutes      from "./routes/cartRoutes.js";
import favoriteRoutes  from "./routes/favoriteRoutes.js";
import orderRoutes     from "./routes/orderRoutes.js";

import fs from "fs";
import { errorHandler } from "./middleware/errorHandler.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Crea la app Express y registra infraestructura común, rutas y manejo centralizado de errores.
const app = express();

app.use(cors({ origin: "*" }));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());

// Servir archivos estáticos desde /public para Redoc local (ahora en src/public)
app.use('/public', express.static(path.join(__dirname, 'public')));

// Servir frontend y panel admin como estáticos (excepto en tests)

// Eliminar servir archivos estáticos en la raíz para que solo la API responda
// Si necesitas servir el frontend, usa otro servidor o puerto

// Respuesta simple en la raíz para indicar que la API está corriendo
app.get('/', (req, res) => {
  res.json({ message: 'API corriendo' });
});

// Control de check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend corriendo' });
});

// Rutas de la API
app.use("/api/auth",       authRoutes);
app.use("/api/admin",      adminRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products",   productRoutes);
app.use("/api/cart",       cartRoutes);
app.use("/api/favorites",  favoriteRoutes);
app.use("/api/orders",     orderRoutes);

// Redoc: servir documentación generada estáticamente por redoc-cli
app.get("/api-docs", (req, res) => {
  res.sendFile(path.join(__dirname, "public/api-docs.html"));
});

// Servir el archivo openapi.yaml
app.get("/openapi.yaml", (req, res) => {
  res.sendFile(path.join(__dirname, "./docs/openapi.yaml"));
});

// Script para generar documentación Redoc automáticamente
// Ejecuta: npm run docs

// package.json:
// "scripts": {
//   "docs": "redoc-cli bundle ./src/docs/openapi.yaml -o ./src/public/api-docs.html"
// }

// Luego sirve el archivo api-docs.html como estático:
// app.use('/public', express.static(path.join(__dirname, 'public')));

// Accede a http://localhost:3000/public/api-docs.html para ver la documentación generada.

// Manejador de errores centralizado
app.use(errorHandler);

export default app;





