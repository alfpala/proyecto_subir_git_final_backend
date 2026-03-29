// Module: api/src/middleware/auth.js


import jwt from "jsonwebtoken";

/**
 * Verifica que la petición incluya un JWT válido y adjunta el payload en req.user.
 */
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ msg: "Token requerido" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({ msg: "Token inválido o expirado" });
  }
};

/**
 * Reutiliza la validación de token y además exige que el usuario tenga rol admin.
 */
export const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role !== "admin")
      return res.status(403).json({ msg: "Acceso solo para administradores" });
    next();
  });
};


// Section: Main



