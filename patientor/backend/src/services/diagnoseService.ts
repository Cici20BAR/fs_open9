import diagnoseData from '../../data/diagnoses.ts';
import type { Diagnosis } from '../types.ts';

const getDiagnoses = (): Diagnosis[] => {
  return diagnoseData;
};

export default {
  getDiagnoses,
};