import { Router } from 'express';
import { prisma, broadcast } from '../index';

const router = Router();

router.get('/', async (req, res) => {
  const sensors = await prisma.sensor.findMany({ include: { data: { take: 10, orderBy: { timestamp: 'desc' } } } });
  res.json(sensors);
});

router.post('/data', async (req, res) => {
  const { sensorId, value, unit } = req.body;
  try {
    const data = await prisma.sensorData.create({
      data: { sensorId, value, unit }
    });
    broadcast('sensor_update', data);
    res.json(data);
  } catch (error) {
    res.status(400).json({ error: 'Failed' });
  }
});

export default router;
