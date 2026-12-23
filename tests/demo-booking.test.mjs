import assert from "node:assert/strict";
import test from "node:test";
import {
  DEMO_TICKET_PRICE_EUR,
  getDemoMovieTitle,
  parseDemoSessionId,
} from "../lib/demo-booking.ts";

test("session ID preserves a full ISO date and HH:mm time", () => {
  assert.deepEqual(parseDemoSessionId("1-2025-02-01-12:00"), {
    movieId: "1", date: "2025-02-01", time: "12:00",
  });
});

test("session parser rejects malformed or out-of-range time strings", () => {
  for (const value of ["", "abc", "1-2025-02-01", "1-2025-02-01-25:00", "1-2025-02-01-12:78"]) {
    assert.equal(parseDemoSessionId(value), null);
  }
});

test("demo movie names and ticket price remain explicit", () => {
  assert.equal(getDemoMovieTitle("1"), "Интерстеллар");
  assert.equal(getDemoMovieTitle("2"), "Начало");
  assert.equal(DEMO_TICKET_PRICE_EUR, 8);
});
