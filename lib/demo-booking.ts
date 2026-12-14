/** Shared utilities for the prototype's *demonstration* booking flow. */
export const DEMO_TICKET_PRICE_EUR = 8;

const DEMO_MOVIE_TITLES: Record<string, string> = {
  "1": "Интерстеллар",
  "2": "Начало",
  "3": "Джокер",
};

export function getDemoMovieTitle(movieId: string): string {
  return DEMO_MOVIE_TITLES[movieId] ?? `Фильм №${movieId}`;
}

/** A session ID is composed as movieId-YYYY-MM-DD-HH:mm. */
export function parseDemoSessionId(sessionId: string):
  | { movieId: string; date: string; time: string }
  | null {
  const match = /^(\\d+)-(\\d{4}-\\d{2}-\\d{2})-([01]\\d|2[0-3]):([0-5]\\d)$/.exec(sessionId);
  if (!match) return null;
  return { movieId: match[1], date: match[2], time: `${match[3]}:${match[4]}` };
}
