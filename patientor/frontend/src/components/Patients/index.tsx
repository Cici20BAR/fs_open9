import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Alert, Button, Dialog, DialogContent, DialogTitle } from "@mui/material";
import type { Diagnosis, EntryWithoutId, Patient } from "../../types";
import patientService from "../../services/patients";
import EntryDetails from "../EntryDetails";
import AddEntry from "../AddEntry";

interface PatientDetailsPageProps {
  diagnoses: Diagnosis[];
}

const PatientDetailsPage = ({ diagnoses }: PatientDetailsPageProps) => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [entryFormOpen, setEntryFormOpen] = useState(false);
  const [entryError, setEntryError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    patientService.getById(id).then((data) => {
      setPatient(data);
    });
  }, [id]);

  const submitEntry = async (entry: EntryWithoutId) => {
    if (!id) return;

    try {
      const savedEntry = await patientService.addEntry(id, entry);
      setPatient((current) =>
        current ? { ...current, entries: [...current.entries, savedEntry] } : current
      );
      setEntryError(null);
      setEntryFormOpen(false);
    } catch {
      setEntryError("Could not add the entry. Please check the form and try again.");
    }
  };

  if (!patient) {
    return <p>Loading patient details...</p>;
  }

  return (
    <section>
      <h2>{patient.name}</h2>
      <p>Gender: {patient.gender}</p>
      <p>Occupation: {patient.occupation}</p>
      {patient.dateOfBirth && <p>Date of birth: {patient.dateOfBirth}</p>}
      {patient.ssn && <p>SSN: {patient.ssn}</p>}
      <Button
        variant="contained"
        sx={{ my: 2 }}
        onClick={() => {
          setEntryError(null);
          setEntryFormOpen(true);
        }}
      >
        Add New Entry
      </Button>
      <Dialog fullWidth open={entryFormOpen} onClose={() => setEntryFormOpen(false)}>
        <DialogTitle>Add a patient entry</DialogTitle>
        <DialogContent>
          {entryError && <Alert severity="error">{entryError}</Alert>}
          <AddEntry
            diagnoses={diagnoses}
            onSubmit={submitEntry}
            onCancel={() => setEntryFormOpen(false)}
          />
        </DialogContent>
      </Dialog>
      {patient.entries.length > 0 && (
        <div>
          <h3>Entries:</h3>
          {patient.entries.map((entry) => (
            <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
          ))}
        </div>
      )}
    </section>
  );
};

export default PatientDetailsPage;
