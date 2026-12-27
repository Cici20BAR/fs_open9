import express from 'express';
import patientService from '../src/services/PatientService.ts';
import { newEntrySchema, newPatientSchema } from '../src/utils.ts';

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
router.get('/:id', (req, res) => {
  const patient = patientService.findPatientById(req.params.id);
  if (!patient) {
    res.status(404).json({ error: 'Patient not found.' });
    return;
  }
  res.json(patient);
});
router.post('/:id/entries',(req,res)=>{
  const passed=newEntrySchema.safeParse(req.body);
  if(!passed.success){
    res.status(400).json({error:passed.error.issues});
    return;
  }
  const addEntry=patientService.addEntry(req.params.id,passed.data);
  if(!addEntry){
    res.status(404).json({error:"Patient not found"});
    return;
  }
  res.json(addEntry);
});
export default router;
