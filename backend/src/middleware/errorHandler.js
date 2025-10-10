export const errorHandler = (err, req, res, next) => {
  console.error('Erreur serveur:', err);

  // Erreur JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: "Token invalide" });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: "Token expiré" });
  }

  // Erreur de validation Prisma
  if (err.code === 'P2002') {
    return res.status(400).json({ error: "Une ressource avec ces données existe déjà" });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({ error: "Ressource non trouvée" });
  }

  // Erreur Multer
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: "Fichier trop volumineux" });
  }

  // Erreur par défaut
  const statusCode = err.statusCode || 500;
  const message = err.message || "Erreur interne du serveur";

  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};