import { v1 as uuid } from 'uuid';
import patientdata from '../../data/patients.ts';
import type { NonSensitivePatient, Patient ,NewPatient, Entry, EntryWithoutId} from '../types.ts';

const getPatients = (): NonSensitivePatient[] => {
    return patientdata.map(({ ssn: _ssn, ...patient }: Patient) => patient);
};

const addPatient = (patient: NewPatient): Patient => {
    const newPatient = {
        id:uuid(),
        ...patient,
        entries: []
    };
    patientdata.push(newPatient);
    return newPatient;
};
const findPatientById = (id: string): Patient | undefined => {
    return patientdata.find((patient) => patient.id === id);
};
const addEntry=(patientId:string,entry:EntryWithoutId):Entry|undefined=>{
    const newEntry={
        id:uuid(),
        ...entry
    };
    const patient = patientdata.find((p) => p.id === patientId);
    if(patient){
        patient.entries.push(newEntry);

    }else{  
        return undefined;
    }
    return newEntry;
};
export default {
    getPatients,
    addPatient,
    findPatientById,
    addEntry
};
