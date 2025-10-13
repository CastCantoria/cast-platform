import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getPages = async (req, res) => {
  res.json([]); // Basique pour démarrer
};

export const getPageById = async (req, res) => {
  res.json({}); // Basique pour démarrer
};

export const createPage = async (req, res) => {
  res.status(201).json(req.body);
};

export const updatePage = async (req, res) => {
  res.json(req.body);
};

export const deletePage = async (req, res) => {
  res.json({ message: 'Page supprimée' });
};