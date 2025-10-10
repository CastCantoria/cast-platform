// backend/src/controllers/memberController.js
const uploadAvatar = async (req, res) => {
  try {
    // Prière avant traitement
    console.log("🙏 Début de l'upload - Que l'Esprit Saint guide ce fichier");
    
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "cast-cantoria/members/avatars",
      transformation: [
        { width: 300, height: 300, crop: "fill" },
        { quality: "auto" }
      ]
    });

    // Bénédiction du lien généré
    return res.status(200).json({
      success: true,
      message: "Avatar uploadé avec grâce",
      avatarUrl: result.secure_url
    });
  } catch (error) {
    console.error("Erreur lors de l'upload:", error);
    return res.status(500).json({
      success: false,
      message: "L'upload a rencontré une difficulté"
    });
  }
};