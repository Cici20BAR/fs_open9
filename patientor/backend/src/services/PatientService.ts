import { v1 as uuid } from 'uuid';
import patientdata from '../../data/patients.ts';
import type { NonSensitivePatient, Patient ,NewPatient} from '../types.ts';

const getPatients = (): NonSensitivePatient[] => {
    return patientdata.map(({ ssn: _ssn, ...patient }: Patient) => patient);
};

const addPatient = (patient: NewPatient): Patient => {
    const newPatient = {
        id:uuid(),
        ...patient
    };
    patientdata.push(newPatient);
    return newPatient;
};
export default {
    getPatients,
    addPatient,
};
