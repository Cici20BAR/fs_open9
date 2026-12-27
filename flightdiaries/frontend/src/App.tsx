import './App.css';
import { useEffect, useState, type FormEvent } from 'react';
import type { DiaryEntry, NewDiaryEntry } from './types';
import diaryService from './services/diaryService';

const visibilityOptions = ['great', 'good', 'ok', 'poor'] as const;
const weatherOptions = ['sunny', 'rainy', 'cloudy', 'stormy', 'windy'] as const;

function App() {
  const [diaries, setDiaries] = useState<DiaryEntry[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    diaryService.getAll().then(setDiaries);
  }, []);

  const addDiary = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const newDiaryEntry: NewDiaryEntry = {
      date: formData.get('date') as string,
      visibility: formData.get('visibility') as NewDiaryEntry['visibility'],
      weather: formData.get('weather') as NewDiaryEntry['weather'],
      comment: formData.get('comment') as string,
    };

    try {
      const addedDiary = await diaryService.create(newDiaryEntry);
      setDiaries((currentDiaries) => currentDiaries.concat(addedDiary));
      form.reset();
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Could not add diary entry');
    }
  };

  return (
    <>
      <section>
        <h2>Diary entries</h2>
        {diaries.map((diary) => (
          <div key={diary.id}>
            <h3>{diary.date}</h3>
            <p>Visibility: {diary.visibility}</p>
            <p>Weather: {diary.weather}</p>
            {diary.comment && <p>Comment: {diary.comment}</p>}
          </div>
        ))}
      </section>

      <section>
        <h2>Add new diary entry</h2>
        <form onSubmit={addDiary}>
          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

          <div>
            <label>
              Date
              <input type="date" name="date" required />
            </label>
          </div>

          <fieldset>
            <legend>Visibility</legend>
            {visibilityOptions.map((option) => (
              <label key={option}>
                <input type="radio" name="visibility" value={option} required />
                {option}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend>Weather</legend>
            {weatherOptions.map((option) => (
              <label key={option}>
                <input type="radio" name="weather" value={option} required />
                {option}
              </label>
            ))}
          </fieldset>

          <div>
            <label>
              Comment
              <input name="comment" />
            </label>
          </div>

          <button type="submit">Add</button>
        </form>
      </section>
    </>
  );
}

export default App;
