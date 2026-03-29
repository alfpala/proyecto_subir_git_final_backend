// Module: api/src/middleware/errorHandler.js


// Middleware de gestión de errores centralizado
/**
 * Normaliza cualquier error lanzado en la app y responde con un JSON consistente.
 */
export const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);

  const status = err.status || 500;
  const message = err.message || "Error interno del servidor";

  res.status(status).json({
    error: true,
    message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

// Wrapper asíncrono para evitar try/catch en cada controlador
/**
 * Envuelve handlers async para reenviar errores a Express mediante next().
 */
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};


// Section: Main



