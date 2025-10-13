import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getPosts = async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(posts);
  } catch (error) {
    console.error('Error getting posts:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.findUnique({ where: { id } });
    res.json(post);
  } catch (error) {
    console.error('Error getting post:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const createPost = async (req, res) => {
  try {
    const post = await prisma.post.create({ 
      data: { ...req.body, authorId: 'default-user-id' }
    });
    res.status(201).json(post);
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.post.update({ where: { id }, data: req.body });
    res.json(post);
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.post.delete({ where: { id } });
    res.json({ message: 'Post supprimé' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};