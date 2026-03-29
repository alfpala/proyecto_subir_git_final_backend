// Module: api/src/server.js

// Section: Main
/**
 * Entrada del módulo principal para este archivo.
 */



import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

// Inicia el servidor HTTP usando el puerto definido en las variables de entorno.
app.listen(process.env.PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
  console.log(`Docs: http://localhost:${process.env.PORT}/api-docs`);
});





