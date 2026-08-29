import { Router } from 'express';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    success: true,
    service: 'trip-service',
    status: 'ok',
  });
});



export default router;