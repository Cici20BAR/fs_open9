
export const argumentExtractor = (
  args: string[]
): { height: number; weight: number } => {
  if (args.length !== 4) {
    throw new Error("Usage: bmi <height in cm> <weight in kg>");
  }

  const height = Number(args[2]);
  const weight = Number(args[3]);

  if (!Number.isFinite(height) || !Number.isFinite(weight)) {
    throw new Error("Provided values are not numbers");
  }

  return { height, weight };
};

export const exerciseArgumentExtractor = (
  args: string[]
): { target: number; dailyExercises: number[] } => {
  if (args.length < 4) {
    throw new Error(
      "Usage: exercise <target> <exercise hours for day 1> [day 2] ..."
    );
  }

  const target = Number(args[2]);
  const dailyExercises = args.slice(3).map(Number);

  if (
    !Number.isFinite(target) ||
    dailyExercises.some((hours) => !Number.isFinite(hours))
  ) {
    throw new Error("Provided values are not numbers");
  }

  return { target, dailyExercises };
};