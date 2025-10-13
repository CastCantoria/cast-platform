export const uploadFile = async (req, res) => {
  res.json({ message: 'Upload réussi', file: req.file });
};

export const deleteFile = async (req, res) => {
  res.json({ message: 'Fichier supprimé' });
};