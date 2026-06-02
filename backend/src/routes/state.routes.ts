import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Get all states' });
});

router.post('/', (req, res) => {
  res.json({ message: 'Create state' });
});

export default router;
