import { z } from 'zod';
import { Gender } from './types.ts';
import { HealthCheckRating } from './types.ts';
import type { EntryWithoutId } from './types.ts';

export const newPatientSchema = z.object({
  name: z.string(),
  dateOfBirth: z.string(),
  ssn: z.string(),
  gender: z.enum([Gender.Male, Gender.Female, Gender.Other]),
  occupation: z.string(),
});
export const baseEntrySchema = z.object({
  description: z.string().min(1),
  date: z.string().date(),
  specialist: z.string().min(1),
  diagnosisCodes: z.array(z.string()).optional(),
});
const HealthCheckEntrySchema = baseEntrySchema.extend({
  type: z.literal('HealthCheck'),
  healthCheckRating: z.nativeEnum(HealthCheckRating),
});
const hospitalEntrySchema = baseEntrySchema.extend({
  type: z.literal('Hospital'),
  discharge: z.object({
    date: z.string().date(),
    criteria: z.string().min(1),
  }),
});

const occupationalHealthcareEntrySchema = baseEntrySchema.extend({
  type: z.literal('OccupationalHealthcare'),
  employerName: z.string().min(1),
  sickLeave: z
    .object({
      startDate: z.string().date(),
      endDate: z.string().date(),
    })
    .optional(),
});
export const newEntrySchema = z.discriminatedUnion('type', [
  HealthCheckEntrySchema,
  hospitalEntrySchema,
  occupationalHealthcareEntrySchema
]);

export const toNewEntry = (object: unknown): EntryWithoutId => {
  return newEntrySchema.parse(object);
};
