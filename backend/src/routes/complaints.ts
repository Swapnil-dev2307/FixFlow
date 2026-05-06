import { Router } from 'express';
import { prisma, broadcast } from '../index';

const router = Router();

router.get('/', async (req, res) => {
  const complaints = await prisma.complaint.findMany({ include: { reporter: { select: { name: true, email: true } } }, orderBy: { createdAt: 'desc' } });
  res.json(complaints);
});

router.post('/', async (req, res) => {
  const { title, description, category, latitude, longitude, reporterId } = req.body;
  try {
    const complaint = await prisma.complaint.create({
      data: { title, description, category, latitude, longitude, reporterId }
    });
    broadcast('new_complaint', complaint);
    res.json(complaint);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create complaint' });
  }
});

router.patch('/:id/status', async (req, res) => {
  const { status } = req.body;
  try {
    const complaint = await prisma.complaint.update({
      where: { id: req.params.id },
      data: { status }
    });
    broadcast('complaint_updated', complaint);
    res.json(complaint);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update' });
  }
});

export default router;
