import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';

const app = express();
app.use(express.json());
app.get('/ping', (_req, res) => {
  res.send('pong');
});
app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});
app.get('/bmi', (req, res) => {
    const { height, weight } = req.query;
    if (
      typeof height !== 'string' ||
      typeof weight !== 'string'
    ) {
      res.status(400).json({ error: 'malformatted parameters' });
      return;
    }

    const heightInCm = Number(height);
    const weightInKg = Number(weight);
    if (
      !Number.isFinite(heightInCm) ||
      !Number.isFinite(weightInKg) ||
      heightInCm <= 0 ||
      weightInKg <= 0
    ) {
      res.status(400).json({ error: 'malformatted parameters' });
      return;
    }

    const bmi = calculateBmi(heightInCm, weightInKg);
    res.json({ height: heightInCm, weight: weightInKg, bmi });
});
app.post('/exercises', (req, res) => {
const body: unknown = req.body;
if(!body || typeof body !== 'object') {
     res.status(400).json({ error: 'Request body must be a JSON object' });
     return;
}
const parameters = body as { daily_exercises?: unknown; target?: unknown };
if(!('daily_exercises' in parameters) || !('target' in parameters)) {
    res.status(400).json({ error: 'parameters missing' });
    return;
}
const { daily_exercises, target } = parameters;
if (typeof target !== 'number' || !Number.isFinite(target) || !Array.isArray(daily_exercises)) {
    res.status(400).json({ error: 'malformatted parameters' });
    return;
}
const exerciseValues: number[] = [];
for (const hour of daily_exercises) {
    if (typeof hour !== 'number' || !Number.isFinite(hour)) {
        res.status(400).json({ error: 'malformatted parameters' });
        return;
    }
    exerciseValues.push(hour);
}
const result = calculateExercises(exerciseValues, target);
res.json(result);
});


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});