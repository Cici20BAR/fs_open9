
import { exerciseArgumentExtractor } from "./utils.ts";

interface Result {
  periodLength: number;
  trainingDays: number;
  average: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription: string;
  target: number;
}

export const calculateExercises = (
  dailyExercises: number[],
  target: number
): Result => {
  if (dailyExercises.length === 0) {
    throw new Error("At least one daily exercise value is required");
  }

  const periodLength = dailyExercises.length;
  const trainingDays = dailyExercises.filter((hours) => hours > 0).length;
  const average =
    dailyExercises.reduce((sum, hours) => sum + hours, 0) / periodLength;
  const success = average >= target;

  let rating: 1 | 2 | 3;
  let ratingDescription: string;

  if (average >= target) {
    rating = 3;
    ratingDescription = "Target achieved";
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = "Not too bad but could be better";
  } else {
    rating = 1;
    ratingDescription = "You need to train more";
  }

  return {
    periodLength,
    trainingDays,
    average,
    success,
    rating,
    ratingDescription,
    target,
  };
};

if (process.argv[1] === import.meta.filename) {
  try {
    const { target, dailyExercises } = exerciseArgumentExtractor(process.argv);
    console.log(calculateExercises(dailyExercises, target));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}