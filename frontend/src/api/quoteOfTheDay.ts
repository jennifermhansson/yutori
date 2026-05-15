import { apiFetchExternal } from "./client";
import type { QuotesData } from "./types";

export async function getQuote() {

  const base_URL: string = "https://api.api-ninjas.com/v2/randomquotes" 
  const keywords: string[] = [
    "inspirational",
    "courage",
    "success",
    "happiness",
  ];

  const randomKeyword: string = keywords[Math.floor(Math.random() * keywords.length)];

  const response = await apiFetchExternal<QuotesData[]>(
    `${base_URL}?categories=${randomKeyword}&maxLength=100`,
    {
      method: "GET",
      headers: {
        "X-Api-Key": import.meta.env.VITE_APININJAS_API_KEY 
      }
    },
  );
  return response;
}
