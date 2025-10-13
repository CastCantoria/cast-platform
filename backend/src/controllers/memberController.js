import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const getMembers = async (req, res) => {
  try {
    const members = await prisma.member.findMany({
      include: { user: { select: { email: true, name: true } } },
      orderBy: { firstName: 'asc' }
    });
    res.json(members);
  } catch (error) {
    console.error('Error getting members:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const getMemberById = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await prisma.member.findUnique({ 
      where: { id },
      include: { user: { select: { email: true, name: true } } }
    });
    
    if (!member) {
      return res.status(404).json({ error: 'Membre non trouvé' });
    }
    
    res.json(member);
  } catch (error) {
    console.error('Error getting member:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const createMember = async (req, res) => {
  try {
    const member = await prisma.member.create({ data: req.body });
    res.status(201).json(member);
  } catch (error) {
    console.error('Error creating member:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const updateMember = async (req, res) => {
  try {
    const { id } = req.params;
    const member = await prisma.member.update({
      where: { id },
      data: req.body
    });
    res.json(member);
  } catch (error) {
    console.error('Error updating member:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

export const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.member.delete({ where: { id } });
    res.json({ message: 'Membre supprimé' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};