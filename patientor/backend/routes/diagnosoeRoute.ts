import express from 'express';
import diagnoseService from '../src/services/diagnoseService.ts';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(diagnoseService.getDiagnoses());
});

export default router;