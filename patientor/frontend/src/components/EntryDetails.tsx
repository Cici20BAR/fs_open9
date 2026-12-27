import { Box } from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import WorkIcon from "@mui/icons-material/Work";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import FavoriteIcon from "@mui/icons-material/Favorite";

import type {
  Diagnosis,
  Entry,
  HealthCheckEntry,
  HospitalEntry,
  OccupationalHealthcareEntry,
} from "../types";
import { HealthCheckRating } from "../types";
  const assertNever = (value: never): never => {
    throw new Error(
      `Unhandled discriminated union member: ${JSON.stringify(value)}`
    );
  }
  const RatingValueColors: Record<HealthCheckRating, string> = {
    [HealthCheckRating.Healthy]: "green",
    [HealthCheckRating.LowRisk]: "yellow",
    [ HealthCheckRating.HighRisk]:"orange",
    [HealthCheckRating.CriticalRisk]:"red"
  }
const DiagnosisList=({
  codes,
  diagnoses
}:{
  codes?:Array<Diagnosis["code"]>;
  diagnoses:Diagnosis[]
})=>{
  if(!codes||codes.length==0){
    return null
  }

  return(

  <ul>
      {codes.map((code) => {
        const diagnosis = diagnoses.find((d) => d.code === code);
        return (
          <li key={code}>
            {code} {diagnosis?.name}
          </li>
        );
      })}
    </ul>
  );
}
const HospitalEntryDetails=({
  entry,
  diagnoses
}:{
  entry:HospitalEntry,
  diagnoses:Diagnosis[]
})=>(
  <Box sx={{ border: "1px solid black", borderRadius: 1, p: 1.5, mb: 1.5 }}>
    <div>
      {entry.date}<LocalHospitalIcon/>

    </div>
    <div>
      <i>{entry.description}</i>
      </div>
      <DiagnosisList codes={entry.diagnosisCodes} diagnoses={diagnoses}/>

      <div>
        discharge:{entry.discharge.date} ({entry.discharge.criteria})

      </div>
      <div>
        discharged by :{entry.specialist}
      </div>

  </Box>
)
const OccupationalEntryDetails = ({
  entry,
  diagnoses,
}: {
  entry: OccupationalHealthcareEntry;
  diagnoses: Diagnosis[];
}) => (
  <Box sx={{ border: "1px solid black", borderRadius: 1, p: 1.5, mb: 1.5 }}>
    <div>
      {entry.date} <WorkIcon /> <i>{entry.employerName}</i>
    </div>
    <div>
      <i>{entry.description}</i>
    </div>
    <DiagnosisList codes={entry.diagnosisCodes} diagnoses={diagnoses} />
    {entry.sickLeave && (
      <div>
        sick leave: {entry.sickLeave.startDate} - {entry.sickLeave.endDate}
      </div>
    )}
    <div>diagnose by {entry.specialist}</div>
  </Box>
);
const HealthCheckEntryDetails = ({
  entry,
  diagnoses,
}: {
  entry: HealthCheckEntry;
  diagnoses: Diagnosis[];
}) => (
  <Box sx={{ border: "1px solid black", borderRadius: 1, p: 1.5, mb: 1.5 }}>
    <div>
      {entry.date} <MedicalServicesIcon />
    </div>
    <div>
      <i>{entry.description}</i>
    </div>
    <FavoriteIcon sx={{ color: RatingValueColors[entry.healthCheckRating] }} />
    <DiagnosisList codes={entry.diagnosisCodes} diagnoses={diagnoses} />
    <div>diagnose by {entry.specialist}</div>
  </Box>
);


interface EntryDetailsProps {
  entry: Entry;
  diagnoses: Diagnosis[];
}
const EntryDetails=({entry,diagnoses}:EntryDetailsProps)=>{
  switch(entry.type){
    case "Hospital":
      return <HospitalEntryDetails entry={entry} diagnoses={diagnoses}/>
      case "HealthCheck":
      return <HealthCheckEntryDetails entry={entry} diagnoses={diagnoses}/>
    case "OccupationalHealthcare":
      return <OccupationalEntryDetails entry={entry} diagnoses={diagnoses}/>

      default:
        assertNever(entry);

  }

}
export default EntryDetails;
