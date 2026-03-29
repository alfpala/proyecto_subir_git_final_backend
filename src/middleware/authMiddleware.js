// Module: api/src/middleware/authMiddleware.js


import jwt from "jsonwebtoken";

/**
 * Middleware alternativo de autenticación JWT.
 * Mantiene compatibilidad con código antiguo que aún importa este archivo.
 */
export const verifyToken = (req,res,next) => {

 const authHeader = req.headers.authorization;

 if(!authHeader)
  return res.status(401).json({message:"No autorizado"});

 const token = authHeader.split(" ")[1];

 jwt.verify(token, process.env.JWT_SECRET,(err,user)=>{

  if(err)
   return res.status(403).json({message:"Token inválido"});

  req.user = user;
  next();

 });

};


// Section: Main



