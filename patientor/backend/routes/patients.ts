import express from 'express';
import patientService from '../src/services/PatientService.ts';
import { newPatientSchema } from '../src/utils.ts';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json(patientService.getPatients());
});

router.post('/', (req, res) => {
  const parsed = newPatientSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Patient data is missing or invalid.' });
    return;
  }

  const newPatient = patientService.addPatient(parsed.data);
  res.json(newPatient);
});
export default router;
