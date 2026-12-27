import { useForm, Controller } from "react-hook-form";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import type { Diagnosis, EntryWithoutId, HealthCheckRating as Rating } from "../types";
import { HealthCheckRating } from "../types";

interface Props {
  diagnoses: Diagnosis[];
  onSubmit: (values: EntryWithoutId) => void;
  onCancel: () => void;
}

type EntryType = EntryWithoutId["type"];
interface EntryFormValues {
  type: EntryType;
  description: string;
  date: string;
  specialist: string;
  diagnosisCodes: string[];
  healthCheckRating: string;
  dischargeDate: string;
  dischargeCriteria: string;
  employerName: string;
  sickLeaveStartDate: string;
  sickLeaveEndDate: string;
}

const AddEntry = ({ diagnoses, onSubmit, onCancel }: Props) => {
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    control,
    watch,
    formState: { errors },
  } = useForm<EntryFormValues>({
    defaultValues: {
      type: "HealthCheck",
      description: "",
      date: "",
      specialist: "",
      diagnosisCodes: [],
      healthCheckRating: "",
      dischargeDate: "",
      dischargeCriteria: "",
      employerName: "",
      sickLeaveStartDate: "",
      sickLeaveEndDate: "",
    },
  });
  const selectedType = watch("type");

  const fieldProps = (name: Exclude<keyof EntryFormValues, "type" | "diagnosisCodes">) => {
    const { ref, ...rest } = register(name, {
      validate: (value) => {
        const required =
          name === "description" || name === "date" || name === "specialist" ||
          (name === "healthCheckRating" && selectedType === "HealthCheck") ||
          ((name === "dischargeDate" || name === "dischargeCriteria") && selectedType === "Hospital") ||
          (name === "employerName" && selectedType === "OccupationalHealthcare");
        return !required || value.trim().length > 0 || "This field is required";
      },
    });
    return { ...rest, inputRef: ref };
  };

  const submit = (data: EntryFormValues) => {
    const common = {
      description: data.description,
      date: data.date,
      specialist: data.specialist,
      ...(data.diagnosisCodes.length ? { diagnosisCodes: data.diagnosisCodes } : {}),
    };

    switch (data.type) {
      case "HealthCheck": {
        const rating = Number(data.healthCheckRating);
        if (!(Object.values(HealthCheckRating) as number[]).includes(rating)) {
          setError("healthCheckRating", { type: "validate", message: "Enter a rating from 0 to 3" });
          return;
        }
        clearErrors("healthCheckRating");
        onSubmit({ ...common, type: "HealthCheck", healthCheckRating: rating as Rating });
        return;
      }
      case "Hospital":
        onSubmit({
          ...common,
          type: "Hospital",
          discharge: { date: data.dischargeDate, criteria: data.dischargeCriteria },
        });
        return;
      case "OccupationalHealthcare": {
        const hasStart = Boolean(data.sickLeaveStartDate);
        const hasEnd = Boolean(data.sickLeaveEndDate);
        if (hasStart !== hasEnd) {
          setError(hasStart ? "sickLeaveEndDate" : "sickLeaveStartDate", {
            type: "validate",
            message: "Enter both sick leave dates, or leave both empty",
          });
          return;
        }
        clearErrors(["sickLeaveStartDate", "sickLeaveEndDate"]);
        onSubmit({
          ...common,
          type: "OccupationalHealthcare",
          employerName: data.employerName,
          ...(hasStart && hasEnd
            ? { sickLeave: { startDate: data.sickLeaveStartDate, endDate: data.sickLeaveEndDate } }
            : {}),
        });
        return;
      }
      default: {
        const exhaustiveCheck: never = data.type;
        return exhaustiveCheck;
      }
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit(submit)} sx={{ border: "1px dashed grey", p: 2, my: 2 }}>
      <Typography variant="h6" sx={{ mb: 1 }}>New patient entry</Typography>
      <FormControl fullWidth variant="standard" sx={{ mb: 2 }}>
        <InputLabel id="entry-type-label">Entry type</InputLabel>
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <Select {...field} labelId="entry-type-label" label="Entry type">
              <MenuItem value="HealthCheck">Health check</MenuItem>
              <MenuItem value="Hospital">Hospital</MenuItem>
              <MenuItem value="OccupationalHealthcare">Occupational healthcare</MenuItem>
            </Select>
          )}
        />
      </FormControl>

      <TextField label="Description" fullWidth variant="standard" sx={{ mb: 1 }} error={Boolean(errors.description)} helperText={errors.description?.message} {...fieldProps("description")} />
      <TextField label="Date" type="date" fullWidth variant="standard" sx={{ mb: 1 }} slotProps={{ inputLabel: { shrink: true } }} error={Boolean(errors.date)} helperText={errors.date?.message} {...fieldProps("date")} />
      <TextField label="Specialist" fullWidth variant="standard" sx={{ mb: 1 }} error={Boolean(errors.specialist)} helperText={errors.specialist?.message} {...fieldProps("specialist")} />

      {selectedType === "HealthCheck" && (
        <FormControl
          fullWidth
          variant="standard"
          sx={{ mb: 1 }}
          error={Boolean(errors.healthCheckRating)}
        >
          <InputLabel id="health-check-rating-label">Health check rating</InputLabel>
          <Controller
            name="healthCheckRating"
            control={control}
            render={({ field }) => (
              <Select {...field} labelId="health-check-rating-label" label="Health check rating">
                <MenuItem value="" disabled>Choose a rating</MenuItem>
                <MenuItem value="0">0 — Healthy</MenuItem>
                <MenuItem value="1">1 — Low risk</MenuItem>
                <MenuItem value="2">2 — High risk</MenuItem>
                <MenuItem value="3">3 — Critical risk</MenuItem>
              </Select>
            )}
          />
          {errors.healthCheckRating?.message && (
            <FormHelperText>{errors.healthCheckRating.message}</FormHelperText>
          )}
        </FormControl>
      )}
      {selectedType === "Hospital" && <>
        <TextField label="Discharge date" type="date" fullWidth variant="standard" sx={{ mb: 1 }} slotProps={{ inputLabel: { shrink: true } }} error={Boolean(errors.dischargeDate)} helperText={errors.dischargeDate?.message} {...fieldProps("dischargeDate")} />
        <TextField label="Discharge criteria" fullWidth variant="standard" sx={{ mb: 1 }} error={Boolean(errors.dischargeCriteria)} helperText={errors.dischargeCriteria?.message} {...fieldProps("dischargeCriteria")} />
      </>}
      {selectedType === "OccupationalHealthcare" && <>
        <TextField label="Employer name" fullWidth variant="standard" sx={{ mb: 1 }} error={Boolean(errors.employerName)} helperText={errors.employerName?.message} {...fieldProps("employerName")} />
        <TextField label="Sick leave start date (optional)" type="date" fullWidth variant="standard" sx={{ mb: 1 }} slotProps={{ inputLabel: { shrink: true } }} error={Boolean(errors.sickLeaveStartDate)} helperText={errors.sickLeaveStartDate?.message} {...fieldProps("sickLeaveStartDate")} />
        <TextField label="Sick leave end date (optional)" type="date" fullWidth variant="standard" sx={{ mb: 1 }} slotProps={{ inputLabel: { shrink: true } }} error={Boolean(errors.sickLeaveEndDate)} helperText={errors.sickLeaveEndDate?.message} {...fieldProps("sickLeaveEndDate")} />
      </>}

      <FormControl fullWidth variant="standard" sx={{ mb: 2 }}>
        <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
        <Controller
          name="diagnosisCodes"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              labelId="diagnosis-codes-label"
              label="Diagnosis codes"
              multiple
              renderValue={(selected) => selected.join(", ")}
            >
              {diagnoses.map((diagnosis) => (
                <MenuItem key={diagnosis.code} value={diagnosis.code}>
                  <Checkbox checked={field.value.includes(diagnosis.code)} />
                  <ListItemText primary={`${diagnosis.code} — ${diagnosis.name}`} />
                </MenuItem>
              ))}
            </Select>
          )}
        />
      </FormControl>

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Button color="error" variant="contained" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="contained">Add</Button>
      </Box>
    </Box>
  );
};

export default AddEntry;
