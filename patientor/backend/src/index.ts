import express from 'express';
import diagnoseRouter from '../routes/diagnosoeRoute.ts';
import patientsRouter from '../routes/patients.ts';

const app = express();
app.use(express.json());

app.use((_req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET,POST');
  next();
});

app.use('/api/diagnoses', diagnoseRouter);
app.use('/api/patients', patientsRouter);
app.use('/api/patients/:id', patientsRouter);
const PORT = 3001;

app.get('/ping', (_req, res) => {
  console.log('someone pinged here');
  res.send('pong');
});

app.get('/api/ping', (_req, res) => {
  console.log('someone pinged api');
  res.send('pong');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
