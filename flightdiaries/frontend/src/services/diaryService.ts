import axios from "axios";
import type { DiaryEntry } from "../types";
const baseUrl = "http://localhost:3000/api/diaries";
export const getAll = async (): Promise<DiaryEntry[]> => {
  const response = await axios.get<DiaryEntry[]>(baseUrl);
  return response.data;
};
export const create = async (newObject: Omit<DiaryEntry, "id">): Promise<DiaryEntry> => {
  const response = await axios.post<DiaryEntry>(baseUrl, newObject);
  return response.data;
}
const diaryService = { getAll, create };

export default diaryService;
