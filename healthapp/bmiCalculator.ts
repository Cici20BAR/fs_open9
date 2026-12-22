import { argumentExtractor } from "./utils.ts";

export const calculateBmi = (heightInCm: number, weightInKg: number): string => {
  if (heightInCm <= 0 || weightInKg <= 0) {
    throw new Error("Height and weight must be positive numbers");
  }

  const heightInMeters = heightInCm / 100;
  const bmi = weightInKg / (heightInMeters * heightInMeters);

  if (bmi < 18.5) {
    return "Underweight";
  }
  if (bmi < 25) {
    return "Normal (healthy weight)";
  }
  if (bmi < 30) {
    return "Overweight";
  }
  return "Obese";
};

if (process.argv[1] === import.meta.filename) {
  try {
    const { height, weight } = argumentExtractor(process.argv);
    console.log(calculateBmi(height, weight));
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}