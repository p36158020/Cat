import { readFileSync } from "node:fs";
import { tool } from "@openai/agents";
import { z } from "zod";

const forecast = JSON.parse(
  readFileSync(new URL("../../data/cafeteria.json", import.meta.url), "utf8")
);

const normalisePlace = (place) => place.trim().toLowerCase();

export function getCrowdForecast(time, place = "") {
  const slot = forecast.slots.find((entry) => entry.time === time);
  if (!slot) {
    return { time, place: place || null, matches: [], message: "No simulated forecast is available for that 15-minute slot." };
  }

  const matches = slot.places
    .filter((entry) => !place || normalisePlace(entry.name) === normalisePlace(place))
    .sort((a, b) => a.crowdLevel - b.crowdLevel || a.waitMinutes - b.waitMinutes);

  return { source: forecast.source, time, place: place || null, matches };
}

export const crowdForecastTool = tool({
  name: "get_crowd_forecast",
  description: "Check simulated campus dining crowd, wait time, and free seats for a 15-minute time slot. Use for every lunch-place recommendation.",
  parameters: z.object({
    time: z.string().describe("The requested 15-minute slot, for example 12:00."),
    place: z.string().optional().describe("A preferred dining place, if the student specified one."),
  }),
  execute: async ({ time, place }) => {
    console.log("[tool] get_crowd_forecast", { time, place: place || null });
    return JSON.stringify(getCrowdForecast(time, place));
  },
});
