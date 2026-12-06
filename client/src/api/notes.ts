import { apiFetch } from "./client";

export const getTopNotes = async () => {
  const response = await apiFetch("/notes/top");
  if (!response.ok) {
    throw new Error("Failed to fetch!");
  }
  return response.json();
};
