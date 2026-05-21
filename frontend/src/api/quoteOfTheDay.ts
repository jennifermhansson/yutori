import quotes from "../data/quotes.json";
import type { Quote } from "./types";

export function getRandomQuote(): Quote {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}
